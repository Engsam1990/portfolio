import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_testimonials",
  title: "List testimonials",
  description: "List client testimonials with the author's name, role, company, rating and quote.",
  inputSchema: {
    featured_only: z
      .boolean()
      .default(false)
      .describe("Return only featured testimonials when true."),
    limit: z.number().int().min(1).max(50).default(20).describe("Max testimonials to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ featured_only, limit }, ctx) => {
    const supabase = await supabaseForUser(ctx);
    let query = supabase
      .from("testimonials")
      .select("name,role,company,content,rating,featured,display_order")
      .order("display_order", { ascending: true })
      .limit(limit);

    if (featured_only) query = query.eq("featured", true);

    const { data, error } = await query;
    if (error) throw new ToolError(error.message);

    const testimonials = data ?? [];
    return {
      content: [{ type: "text", text: JSON.stringify(testimonials, null, 2) }],
      structuredContent: { count: testimonials.length, testimonials },
    };
  },
});
