import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_projects",
  title: "List portfolio projects",
  description:
    "List portfolio projects with title, subtitle, description, tech stack, metrics and live URL.",
  inputSchema: {
    featured_only: z
      .boolean()
      .default(false)
      .describe("Return only featured projects when true."),
    limit: z.number().int().min(1).max(50).default(20).describe("Max projects to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ featured_only, limit }, ctx) => {
    const supabase = await supabaseForUser(ctx);
    let query = supabase
      .from("projects")
      .select(
        "slug,title,subtitle,description,long_description,url,tech_stack,metrics,outcomes,featured,has_case_study,display_order"
      )
      .order("display_order", { ascending: true })
      .limit(limit);

    if (featured_only) query = query.eq("featured", true);

    const { data, error } = await query;
    if (error) throw new ToolError(error.message);

    const projects = data ?? [];
    return {
      content: [{ type: "text", text: JSON.stringify(projects, null, 2) }],
      structuredContent: { count: projects.length, projects },
    };
  },
});
