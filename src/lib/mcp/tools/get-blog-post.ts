import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_blog_post",
  title: "Get blog post",
  description: "Fetch a single published blog post, including its full article content, by slug.",
  inputSchema: {
    slug: z.string().trim().min(1).describe("The post slug, e.g. 'building-restful-apis'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ slug }, ctx) => {
    const supabase = await supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("blog_posts")
      .select(
        "slug,title,excerpt,content,tags,topic_hub,read_time,published_at,cover_image,seo_title,meta_description,primary_keyword,canonical_url"
      )
      .eq("published", true)
      .eq("slug", slug)
      .maybeSingle();

    if (error) throw new ToolError(error.message);
    if (!data) throw new ToolError(`No published blog post found with slug "${slug}".`);

    const post = { ...data, url: `https://samuelmuthui.top/blog/${data.slug}` };
    return {
      content: [{ type: "text", text: JSON.stringify(post, null, 2) }],
      structuredContent: { post },
    };
  },
});
