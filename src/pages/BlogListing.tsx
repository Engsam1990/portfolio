import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, ArrowRight, BookOpen, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { getCoverImage } from "@/lib/cover-image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SEO from "@/components/SEO";
import { TOPIC_HUBS } from "@/lib/topic-hubs";

const POSTS_PER_PAGE = 9;

// Compact pagination: 1 … 4 [5] 6 … 18
const getPageItems = (current: number, total: number): (number | "...")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const items: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push("...");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push("...");
  items.push(total);

  return items;
};

// Fisher-Yates shuffle for randomizing the blog listing
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const }
  }
};

// Category mapping - maps specific tags to broader categories
const CATEGORY_MAP: Record<string, string> = {
  // Web Development & Frontend
  'React': 'Frontend Development',
  'Frontend': 'Frontend Development',
  'Frontend Development': 'Frontend Development',
  'Web Development': 'Frontend Development',
  'UI/UX': 'Frontend Development',
  'User Experience': 'Frontend Development',
  'Responsive Web Design': 'Frontend Development',
  'Mobile-First Design': 'Frontend Development',
  'TypeScript': 'Frontend Development',
  'JavaScript': 'Frontend Development',
  'HTML': 'Frontend Development',
  'CSS': 'Frontend Development',
  'Tailwind CSS': 'Frontend Development',
  'Bootstrap': 'Frontend Development',
  
  // Backend Development
  'Backend': 'Backend Development',
  'Backend Development': 'Backend Development',
  'Node.js': 'Backend Development',
  'Express': 'Backend Development',
  'Python': 'Backend Development',
  'Django': 'Backend Development',
  'Flask': 'Backend Development',
  'PHP': 'Backend Development',
  'Laravel': 'Backend Development',
  'API': 'Backend Development',
  'REST API': 'Backend Development',
  'GraphQL': 'Backend Development',
  'Database': 'Backend Development',
  'MySQL': 'Backend Development',
  'PostgreSQL': 'Backend Development',
  'MongoDB': 'Backend Development',
  'SQL': 'Backend Development',
  'Database Optimization': 'Backend Development',
  
  // DevOps & Infrastructure
  'DevOps': 'DevOps & Infrastructure',
  'AWS': 'DevOps & Infrastructure',
  'Docker': 'DevOps & Infrastructure',
  'Kubernetes': 'DevOps & Infrastructure',
  'CI/CD': 'DevOps & Infrastructure',
  'GitHub Actions': 'DevOps & Infrastructure',
  'Serverless': 'DevOps & Infrastructure',
  'Lambda': 'DevOps & Infrastructure',
  'Monitoring': 'DevOps & Infrastructure',
  'Logging': 'DevOps & Infrastructure',
  
// Mobile Development
  'Mobile': 'Mobile Development',
  'Mobile Development': 'Mobile Development',
  'React Native': 'Mobile Development',
  'Flutter': 'Mobile Development',
  'iOS': 'Mobile Development',
  'Android': 'Mobile Development',
  
  // Other Categories
  'Security': 'Security',
  'API Security': 'Security',
  'Authentication': 'Security',
  'Authorization': 'Security',
  'Testing': 'Testing & Quality',
  'Testing Strategies': 'Testing & Quality',
  'Performance': 'Performance',
  'Performance Optimization': 'Performance',
  'Web Performance': 'Performance',
  'SEO': 'SEO & Marketing',
  'SEO Optimization': 'SEO & Marketing',
  'Design': 'Design',
  'Web Design': 'Design',
  'Graphics Design': 'Design',
  'Architecture': 'Software Architecture',
  'System Design': 'Software Architecture',
  'Microservices': 'Software Architecture',
  'Digital Marketing': 'Marketing',
  'Content Marketing': 'Marketing',
  'Career': 'Career & Growth',
  'Career Development': 'Career & Growth',
  'Freelancing': 'Career & Growth',
  'Productivity': 'Productivity',
  'Productivity Tips': 'Productivity'
};

// Function to map tags to categories
const getPostCategories = (tags: string[]): string[] => {
  // Map each tag to its category, fallback to 'Other' if not mapped
  const categories = tags.map(tag => {
    // Check direct mapping
    if (CATEGORY_MAP[tag]) {
      return CATEGORY_MAP[tag];
    }
    
    // Check case-insensitive match
    const key = Object.keys(CATEGORY_MAP).find(k => 
      k !== '_default' && k.toLowerCase() === tag.toLowerCase()
    );
    if (key) {
      return CATEGORY_MAP[key];
    }
    
    return 'Other'; // Default category
  });
  
  // Remove duplicates while preserving order
  return [...new Set(categories)];
};

const BlogListing = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: blogPosts, isLoading } = useQuery({
    queryKey: ["all-blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("published", true);
    
      if (error) throw error;
      return data || [];
    }
  });

  const posts = blogPosts || [];
  const shuffledPosts = useMemo(() => shuffleArray(posts), [posts]);

  // Function to map tags to categories
  const getPostCategories = (tags: string[]): string[] => {
    // Map each tag to its category, fallback to 'Other' if not mapped
    const categories = tags.map(tag => {
      // Check direct mapping
      if (CATEGORY_MAP[tag]) {
        return CATEGORY_MAP[tag];
      }
      
      // Check case-insensitive match
      const key = Object.keys(CATEGORY_MAP).find(k => 
        k !== '_default' && k.toLowerCase() === tag.toLowerCase()
      );
      if (key) {
        return CATEGORY_MAP[key];
      }
      
      return CATEGORY_MAP._default || "Other";
    });
    
    // Remove duplicates while preserving order
    return [...new Set(categories)];
  };

  // Calculate category counts for sorting
  const categoryCounts: Record<string, number> = {};
  shuffledPosts.forEach(post => {
    const categories = getPostCategories(post.tags || []);
    categories.forEach(category => {
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });
  });

  // Get unique categories sorted by count (descending)
  const allCategories = Object.keys(categoryCounts)
    .sort((a, b) => (categoryCounts[b] || 0) - (categoryCounts[a] || 0));

  const filteredPosts = shuffledPosts.filter(post => {
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const postCategories = getPostCategories(post.tags || []);
    const matchesCategory = !selectedCategory || postCategories.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  // Reset to page 1 when filters change
  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <>
      <SEO 
        title="Blog | Samuel Mwaniki Muthui"
        description="Technical articles, tutorials, and insights on full-stack development, React, Node.js, and more."
        url="https://samuelmuthui.top/blog"
      />
      <div aria-busy={isLoading} className="min-h-screen bg-background">
        <ScrollProgress />
        <Navbar />
        
        <main className="pt-24 pb-16 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
                <BookOpen className="w-4 h-4 text-primary" />
                Blog
              </div>
              <p className="sr-only">Technology insights by Samuel Mwaniki Muthui covering PostgreSQL, AWS, mobile development, APIs, and Kenya technology.</p><h1 className="text-4xl md:text-6xl font-bold mb-6">
                All <span className="text-gradient">Articles</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Technical articles, tutorials, and insights from real-world development
              </p>

              {/* Search */}
              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 glass border-border/50"
                />
              </div>

              {/* Topic hubs */}
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {Object.values(TOPIC_HUBS).map((hub) => (
                  <Link
                    key={hub.slug}
                    to={hub.href}
                    className="rounded-full border border-border/60 px-4 py-2 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {hub.name}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Category filters */}
            {allCategories.length > 0 && (
              <motion.div 
                className="flex flex-wrap gap-2 justify-center mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Badge
                  variant={selectedCategory === null ? "default" : "secondary"}
                  className="cursor-pointer hover:bg-primary/20 transition-colors"
                  onClick={() => handleCategorySelect(null)}
                >
                  All
                </Badge>
                {allCategories.map(category => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "secondary"}
                    className="cursor-pointer hover:bg-primary/20 transition-colors"
                    onClick={() => 
                      handleCategorySelect(selectedCategory === category ? null : category)
                    }
                  >
                    {category} ({categoryCounts[category]})
                  </Badge>
                ))}
              </motion.div>
            )}

            {/* Posts grid */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="glass overflow-hidden">
                    <Skeleton className="h-48 w-full" />
                    <CardContent className="p-6">
                      <Skeleton className="h-5 w-16 mb-4" />
                      <Skeleton className="h-6 w-full mb-3" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No articles found.</p>
              </div>
            ) : (
              <>
                <motion.div 
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  key={currentPage}
                >
                  {paginatedPosts.map((post, postIndex) => (
                    <motion.div key={post.id} variants={itemVariants}>
                      <Link to={`/blog/${post.slug}`}>
                        <Card className="group glass hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:glow overflow-hidden h-full flex flex-col">
                          <div className="relative overflow-hidden">
<img 
  src={getCoverImage(post, 1200, 630)} 
  alt={post.title}
  className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
  loading={postIndex < 3 ? "eager" : "lazy"}
  width="1200"
  height="630"
/>
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                          </div>
                          
                          <CardContent className="p-6 flex flex-col flex-1">
                            <div className="flex flex-wrap gap-2 mb-4">
                              {getPostCategories(post.tags || []).map((category: string, i: number) => (
                                <Badge key={i} variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                                  {category}
                                </Badge>
                              ))}
                            </div>
                            
                            <h2 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                              {post.title}
                            </h2>
                            
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                              {post.excerpt}
                            </p>
                            
                            <div className="flex items-center justify-between pt-4 border-t border-border/50">
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {new Date(post.published_at!).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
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

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav aria-label="Blog pagination" className="mt-14 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="icon"
                        className="glass h-9 w-9"
                        aria-label="Previous page"
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>

                      {getPageItems(currentPage, totalPages).map((item, i) =>
                        item === "..." ? (
                          <span key={`gap-${i}`} className="px-1.5 text-muted-foreground select-none">
                            &hellip;
                          </span>
                        ) : (
                          <Button
                            key={item}
                            variant={item === currentPage ? "default" : "outline"}
                            size="icon"
                            className={item === currentPage ? "h-9 w-9" : "glass h-9 w-9"}
                            aria-current={item === currentPage ? "page" : undefined}
                            aria-label={`Page ${item}`}
                            onClick={() => setCurrentPage(item as number)}
                          >
                            {item}
                          </Button>
                        )
                      )}

                      <Button
                        variant="outline"
                        size="icon"
                        className="glass h-9 w-9"
                        aria-label="Next page"
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Page {currentPage} of {totalPages} &middot; {filteredPosts.length} articles
                    </p>
                  </nav>
                )}
              </>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogListing;