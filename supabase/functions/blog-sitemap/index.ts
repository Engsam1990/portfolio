import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const DEFAULT_SITE_URL = Deno.env.get("SITE_URL") || "https://samuelmuthui.top";

function normalizeSiteUrl(value: string | null): string {
  const url = (value || DEFAULT_SITE_URL).trim().replace(/\/$/, "");
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "GET") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "text/plain" },
    });
  }

  try {
    const requestUrl = new URL(req.url);
    const siteUrl = normalizeSiteUrl(requestUrl.searchParams.get("siteUrl"));

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!
    );

    const { data: posts, error } = await supabase
      .from("blog_posts")
      .select("slug, updated_at, published_at, created_at")
      .eq("published", true)
      .order("published_at", { ascending: false, nullsFirst: false });

    if (error) throw error;

    const items = (posts || []).map((post) => {
      const lastmod = post.updated_at || post.published_at || post.created_at;
      return `  <url>\n    <loc>${escapeXml(`${siteUrl}/blog/${post.slug}`)}</loc>\n    <lastmod>${new Date(lastmod).toISOString()}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch (error: any) {
    console.error("blog-sitemap error", error);
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><error>${escapeXml(error?.message || "Failed to generate sitemap")}</error>`,
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/xml; charset=utf-8",
        },
      }
    );
  }
});
