import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TOPIC_HUBS } from "@/lib/topic-hubs";
import { getCoverImage } from "@/lib/cover-image";

const HUBS = TOPIC_HUBS;

const TopicHub = () => {
  const { topic } = useParams();
  const config = topic ? HUBS[topic] : undefined;

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["topic-hub", topic],
    enabled: !!config,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, slug, title, excerpt, cover_image, tags, read_time, published_at")
        .eq("published", true)
        .overlaps("tags", config?.keywords || [])
        .order("published_at", { ascending: false })
        .limit(18);

      if (error) throw error;
      return data || [];
    },
  });

  if (!config) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold">Topic not found</h1>
          <Link className="text-primary underline" to="/blog">Browse the blog</Link>
        
        <section className="mt-16 border-t pt-10">
          <h2 className="text-2xl font-bold mb-5">Explore more topic hubs</h2>
          <div className="flex flex-wrap gap-3">
            {Object.values(HUBS)
              .filter((hub) => hub.slug !== topic)
              .map((hub) => (
                <Link
                  key={hub.slug}
                  to={hub.href}
                  className="rounded-full border px-4 py-2 text-sm hover:border-primary transition-colors"
                >
                  {hub.name}
                </Link>
              ))}
          </div>
        </section>
        <section className="mt-12 border-t pt-10">
          <h2 className="text-2xl font-bold mb-4">Commercial resource</h2>
          <p className="text-muted-foreground mb-4">
            Need help applying these concepts to a real project?
          </p>
          <Link
            to="/services"
            className="inline-flex items-center rounded-md border px-4 py-2 hover:border-primary transition-colors"
          >
            Explore development services
          </Link>
        </section>
</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={config.name}
        seoTitle={config.title}
        description={config.description}
        canonicalUrl={`https://samuelmuthui.top/topics/${topic}`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": config.name,
          "description": config.description,
          "url": `https://samuelmuthui.top/topics/${topic}`,
          "isPartOf": {
            "@type": "WebSite",
            "name": "Samuel Mwaniki Muthui",
            "url": "https://samuelmuthui.top/"
          }
        })}</script>
      </Helmet>
      <Navbar />
      <main className="pt-28 pb-16 max-w-6xl mx-auto px-4">
        <div className="max-w-3xl mb-10">
          <p className="text-sm uppercase tracking-wide text-muted-foreground mb-2">Topic hub</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{config.name}</h1>
          <p className="text-lg text-muted-foreground">{config.description}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-52 rounded-xl border animate-pulse" />
            ))
          ) : posts.length ? (
            posts.map(post => (
              <Card key={post.id} className="h-full">
                <img
                  src={getCoverImage(post, 800, 450)}
                  alt={post.title}
                  className="w-full aspect-[16/9] object-cover rounded-t-xl"
                  loading={post === posts[0] ? "eager" : "lazy"}
                />
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {(post.tags || []).slice(0, 3).map((tag: string) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <h2 className="text-xl font-semibold mb-2">
                    <Link className="hover:underline" to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full border rounded-xl p-8">
              <p>No published articles are currently tagged for this topic.</p>
              <Link className="text-primary underline" to="/blog">Browse all articles</Link>
            </div>
          )}
        </div>

        <div className="mt-12 p-6 border rounded-xl">
          <h2 className="text-2xl font-semibold mb-2">More from the blog</h2>
          <p className="text-muted-foreground mb-4">
            Explore practical development articles and case studies from Samuel Muthui.
          </p>
          <Link className="text-primary underline" to="/blog">View all blog posts</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TopicHub;
