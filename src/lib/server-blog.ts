import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export function getServerBlogClient() {
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function getPublishedPosts(limit = 100) {
  const client = getServerBlogClient();
  if (!client) return [];

  const { data, error } = await client
    .from("blog_posts")
    .select("id,slug,title,seo_title,meta_description,canonical_url,excerpt,content,featured_image,author,published_at,updated_at,tags,topic_hub,faqs")
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(`Published blog query failed: ${error.message}`);
  return data ?? [];
}
