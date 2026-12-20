import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { getCoverImage } from "@/lib/cover-image";

// Fallback blog posts for when database is empty
const fallbackPosts = [
  {
    id: "1",
    slug: "building-scalable-rest-apis",
    title: "Building Scalable REST APIs with Node.js and Express",
    excerpt: "Learn how to architect production-ready APIs with proper error handling, validation, and security best practices.",
    published_at: "2025-01-10",
    read_time: "8 min read",
    tags: ["Node.js", "API Design", "Backend"],
    cover_image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop"
  },
  {
    id: "2",
    slug: "mastering-typescript-react",
    title: "Mastering TypeScript: Advanced Patterns for React",
    excerpt: "Explore advanced TypeScript patterns including generics, utility types, and type-safe component design.",
    published_at: "2025-01-05",
    read_time: "12 min read",
    tags: ["TypeScript", "React", "Frontend"],
    cover_image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop"
  },
  {
    id: "3",
    slug: "mpesa-stk-push-guide",
    title: "Implementing M-Pesa STK Push: A Complete Guide",
    excerpt: "Step-by-step tutorial on integrating M-Pesa payment gateway into your web applications with practical examples.",
    published_at: "2024-12-28",
    read_time: "15 min read",
    tags: ["Payments", "M-Pesa", "Integration"],
    cover_image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
  },
  {
    id: "4",
    slug: "mysql-indexing-strategies",
    title: "Database Optimization: Indexing Strategies for MySQL",
    excerpt: "Deep dive into MySQL indexing, query optimization techniques, and performance monitoring for high-traffic applications.",
    published_at: "2024-12-20",
    read_time: "10 min read",
    tags: ["MySQL", "Database", "Performance"],
    cover_image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=400&fit=crop"
  },
  {
    id: "5",
    slug: "aws-deployment-guide",
    title: "Deploying to AWS: EC2, Docker, and CI/CD Pipeline",
    excerpt: "Complete walkthrough of setting up a production deployment pipeline with AWS services and GitHub Actions.",
    published_at: "2024-12-15",
    read_time: "20 min read",
    tags: ["AWS", "DevOps", "Docker"],
    cover_image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop"
  },
  {
    id: "6",
    slug: "realtime-socketio-features",
    title: "Building Real-time Features with Socket.io",
    excerpt: "Create live chat, notifications, and collaborative features using WebSockets and Socket.io.",
    published_at: "2024-12-08",
    read_time: "14 min read",
    tags: ["Socket.io", "Real-time", "WebSocket"],
    cover_image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }
  }
};

const Blog = () => {
  const { data: blogPosts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false })
        .limit(6);
      
      if (error) throw error;
      return data && data.length > 0 ? data : fallbackPosts;
    }
  });

  const posts = blogPosts || fallbackPosts;

  return (
    <section id="blog" className="py-16 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground) / 0.1) 1px, transparent 0)',
        backgroundSize: '60px 60px'
      }} />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <BookOpen className="w-4 h-4 text-primary" />
            Technical Writing
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Latest <span className="text-gradient">Articles</span> & Tutorials
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sharing knowledge and insights from real-world development experiences
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="glass overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-6">
                  <div className="flex gap-2 mb-4">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                  <Skeleton className="h-6 w-full mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {posts.map((post) => (
              <motion.div key={post.id} variants={itemVariants}>
                <Link to={`/blog/${post.slug}`}>
                  <Card className="group glass hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:glow overflow-hidden h-full flex flex-col">
                    <div className="relative overflow-hidden">
                      <motion.img 
                        src={getCoverImage(post, 600, 400)} 
                        alt={post.title}
                        className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                        whileHover={{ scale: 1.05 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                    
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags?.map((tag: string, tagIndex: number) => (
                          <Badge 
                            key={tagIndex} 
                            variant="secondary" 
                            className="text-xs bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <h3 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.read_time}
                          </span>
                        </div>
                        <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                          Read <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* View All Button */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link to="/blog">
            <Button 
              variant="outline" 
              size="lg" 
              className="glass hover:bg-primary/10 hover:border-primary/50 group"
            >
              View All Articles
              <ExternalLink className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
