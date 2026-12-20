import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_services",
  title: "List services",
  description:
    "List the services offered, with description, included features and pricing information.",
  inputSchema: {
    limit: z.number().int().min(1).max(50).default(20).describe("Max services to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    const supabase = await supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("services")
      .select(
        "title,description,features,price_type,price_amount,price_currency,popular,display_order"
      )
      .order("display_order", { ascending: true })
      .limit(limit);

    if (error) throw new ToolError(error.message);

    const services = data ?? [];
    return {
      content: [{ type: "text", text: JSON.stringify(services, null, 2) }],
      structuredContent: { count: services.length, services },
    };
  },
});
