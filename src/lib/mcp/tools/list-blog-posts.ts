import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";
import { quotePostgrestFilterValue } from "../postgrest-filter";

export default defineTool({
  name: "list_blog_posts",
  title: "List blog posts",
  description:
    "List published blog posts with title, slug, excerpt, tags and publish date. Supports keyword search, tag filtering and paging.",
  inputSchema: {
    search: z
      .string()
      .trim()
      .min(1)
      .optional()
      .describe("Optional keyword matched against title and excerpt."),
    tag: z.string().trim().min(1).optional().describe("Optional tag filter."),
    limit: z.number().int().min(1).max(50).default(10).describe("Max posts to return."),
    offset: z.number().int().min(0).default(0).describe("Number of posts to skip."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ search, tag, limit, offset }, ctx) => {
    const supabase = await supabaseForUser(ctx);
    let query = supabase
      .from("blog_posts")
      .select("slug,title,excerpt,tags,topic_hub,read_time,published_at,cover_image")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (search) {
      const filterValue = quotePostgrestFilterValue(`%${search}%`);
      query = query.or(`title.ilike.${filterValue},excerpt.ilike.${filterValue}`);
    }
    if (tag) query = query.contains("tags", [tag]);

    const { data, error } = await query;
    if (error) throw new ToolError(error.message);

    const posts = (data ?? []).map((post) => ({
      ...post,
      url: `https://samuelmuthui.top/blog/${post.slug}`,
    }));

    return {
      content: [{ type: "text", text: JSON.stringify(posts, null, 2) }],
      structuredContent: { count: posts.length, posts },
    };
  },
});
