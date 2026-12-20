import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Briefcase, 
  Settings,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Eye,
  Calendar,
  Users,
  TrendingUp,
  Clock,
  BarChart3,
  Sparkles,
  Loader2,
  Image,
  ImageOff
} from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";
import SEO from "@/components/SEO";
import { getCoverImage } from "@/lib/cover-image";

// Resolves once we know whether an image URL actually renders.
function imageLoads(url: string, timeoutMs = 8000): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new window.Image();
    const done = (ok: boolean) => {
      img.onload = null;
      img.onerror = null;
      resolve(ok);
    };
    const timer = setTimeout(() => done(false), timeoutMs);
    img.onload = () => {
      clearTimeout(timer);
      done(true);
    };
    img.onerror = () => {
      clearTimeout(timer);
      done(false);
    };
    img.src = url;
  });
}

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/admin/login");
        return;
      }

      // Check admin role
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!roleData) {
        await supabase.auth.signOut();
        navigate("/admin/login");
        return;
      }

      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        navigate("/admin/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Queries
  const { data: blogPosts } = useQuery({
    queryKey: ["admin-blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: isAuthenticated
  });

  const { data: testimonials } = useQuery({
    queryKey: ["admin-testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("display_order");
      if (error) throw error;
      return data;
    },
    enabled: isAuthenticated
  });

  const { data: projects } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order");
      if (error) throw error;
      return data;
    },
    enabled: isAuthenticated
  });

  const { data: bookings } = useQuery({
    queryKey: ["admin-bookings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select("*, services(title)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: isAuthenticated
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  // Delete mutations
  const deleteBlogPost = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
      toast({ title: "Blog post deleted" });
    }
  });

  const deleteTestimonial = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("testimonials").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] });
      toast({ title: "Testimonial deleted" });
    }
  });

  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      toast({ title: "Project deleted" });
    }
  });

  const updateBookingStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      toast({ title: "Booking status updated" });
    }
  });

const [isGenerating, setIsGenerating] = useState(false);
const [customTopic, setCustomTopic] = useState("");
const [isRegeneratingImage, setIsRegeneratingImage] = useState<{ [key: string]: boolean }>({});

  const regenerateBlogImage = async (postId: string) => {
  setIsRegeneratingImage(prev => ({ ...prev, [postId]: true }));
  try {
    const snapshotBefore = await supabase
      .from("blog_posts")
      .select("cover_image")
      .eq("id", postId)
      .single();
    const previousCoverUrl = snapshotBefore.data?.cover_image || null;

    const { data, error } = await supabase.functions.invoke("generate-blog-post", {
      body: { postId, regenerateImage: true }
    });
    if (error) throw error;
    if (data?.error) throw new Error(data.error);

    const returnedImageUrl = data?.imageUrl || null;
    if (!returnedImageUrl) {
      throw new Error("No image URL returned from regeneration");
    }

    await supabase.from("blog_posts").update({ cover_image: returnedImageUrl }).eq("id", postId);
    await new Promise(resolve => setTimeout(resolve, 250));

    const { data: verifyPost } = await supabase
      .from("blog_posts")
      .select("cover_image, slug")
      .eq("id", postId)
      .single();

    if (!verifyPost?.cover_image || verifyPost.cover_image !== returnedImageUrl) {
      throw new Error("Cover image was not persisted after regeneration");
    }

    queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
    queryClient.invalidateQueries({ queryKey: ["all-blog-posts"] });
    queryClient.invalidateQueries({ queryKey: ["blog-post"] });
    queryClient.invalidateQueries({ queryKey: ["blog-post", verifyPost.slug] });
    queryClient.removeQueries({ queryKey: ["blog-post"] });
    queryClient.removeQueries({ queryKey: ["blog-post", verifyPost.slug] });

    toast({
      title: "Image Regenerated",
      description: "Blog post image has been successfully regenerated"
    });
  } catch (error: any) {
    console.error("Image regeneration error:", error);
    toast({
      title: "Regeneration Failed",
      description: error.message || "Failed to regenerate image",
      variant: "destructive"
    });
  } finally {
    setIsRegeneratingImage(prev => ({ ...prev, [postId]: false }));
  }
};

const [isFixingImages, setIsFixingImages] = useState(false);

const fixBrokenCoverImages = async () => {
  setIsFixingImages(true);
  try {
    const { data: posts, error } = await supabase
      .from("blog_posts")
      .select("id, slug, cover_image");
    if (error) throw error;

    let checked = 0;
    let fixed = 0;

    for (const post of posts ?? []) {
      checked++;
      const current = post.cover_image?.trim() || "";
      const ok = current ? await imageLoads(current) : false;
      if (ok) continue;

      const replacement = getCoverImage({ id: post.id, slug: post.slug });
      const { error: updateError } = await supabase
        .from("blog_posts")
        .update({ cover_image: replacement })
        .eq("id", post.id);
      if (!updateError) fixed++;
    }

    queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
    queryClient.invalidateQueries({ queryKey: ["all-blog-posts"] });
    queryClient.removeQueries({ queryKey: ["blog-post"] });

    toast({
      title: fixed > 0 ? "Cover images fixed" : "All cover images are valid",
      description: `Checked ${checked} post${checked === 1 ? "" : "s"}, replaced ${fixed} broken or missing photo${fixed === 1 ? "" : "s"}.`
    });
  } catch (error: any) {
    console.error("Cover image repair error:", error);
    toast({
      title: "Repair failed",
      description: error.message || "Could not fix cover images",
      variant: "destructive"
    });
  } finally {
    setIsFixingImages(false);
  }
};



const generateBlogPost = async () => {
  setIsGenerating(true);
  try {
    const { data, error } = await supabase.functions.invoke("generate-blog-post", {
      body: { 
        topic: customTopic.trim() || undefined,
        trigger: "manual"
      }
    });
    if (error) throw error;
    if (data?.error) throw new Error(data.error);

    // Make sure the new article is live straight away, no manual step needed.
    let slug: string | undefined = data?.slug;
    if (!slug && data?.title) {
      const { data: row } = await supabase
        .from("blog_posts")
        .select("slug")
        .eq("title", data.title)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      slug = row?.slug;
    }
    if (slug) {
      await supabase
        .from("blog_posts")
        .update({ published: true, published_at: new Date().toISOString() })
        .eq("slug", slug)
        .eq("published", false);
    }

    queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
    toast({ 
      title: "Blog Post Published 🚀", 
      description: `"${data.title}" is live${slug ? ` at /blog/${slug}` : ""}.` 
    });
    if (slug) window.open(`/blog/${slug}`, "_blank");
    setCustomTopic(""); // Clear the input after successful generation
  } catch (error: any) {
    console.error("Generation error:", error);
    toast({ 
      title: "Generation Failed", 
      description: error.message || "Failed to generate blog post", 
      variant: "destructive" 
    });
  } finally {
    setIsGenerating(false);
  }
};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const stats = [
    { label: "Blog Posts", value: blogPosts?.length || 0, icon: FileText, color: "primary" },
    { label: "Testimonials", value: testimonials?.length || 0, icon: MessageSquare, color: "accent" },
    { label: "Projects", value: projects?.length || 0, icon: Briefcase, color: "primary" },
    { label: "Bookings", value: bookings?.length || 0, icon: Calendar, color: "accent" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO title="Admin Dashboard" noIndex />
      {/* Header */}
      <header className="sticky top-0 z-50 glass-strong border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <LayoutDashboard className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                View Site
              </Button>
            </a>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="glass">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-${stat.color}/10`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="glass mb-6 flex-wrap">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="blog">Blog Posts</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Recent Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {bookings?.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                      <div>
                        <p className="font-medium">{booking.name}</p>
                        <p className="text-sm text-muted-foreground">{booking.email}</p>
                      </div>
                      <Badge variant={booking.status === "pending" ? "secondary" : "default"}>
                        {booking.status}
                      </Badge>
                    </div>
                  ))}
                  {(!bookings || bookings.length === 0) && (
                    <p className="text-muted-foreground text-center py-8">No bookings yet</p>
                  )}
                </CardContent>
              </Card>

<Card className="glass">
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <TrendingUp className="w-5 h-5 text-accent" />
      Quick Actions
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-3">
    <div className="space-y-2">
      <Label>Topic for AI Generation (optional)</Label>
      <Input 
        placeholder="Enter a topic (e.g., 'React Server Components', 'Python Async Programming')"
        value={customTopic}
        onChange={(e) => setCustomTopic(e.target.value)}
      />
    </div>
    <Button 
      className="w-full justify-start" 
      variant="default" 
      onClick={generateBlogPost}
      disabled={isGenerating}
    >
      {isGenerating ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : (
        <Sparkles className="w-4 h-4 mr-2" />
      )}
      {isGenerating ? "Generating Blog Post..." : "Generate AI Blog Post"}
    </Button>
    <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("blog")}>
      <Plus className="w-4 h-4 mr-2" />
      Add Blog Post
    </Button>
    <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("testimonials")}>
      <Plus className="w-4 h-4 mr-2" />
      Add Testimonial
    </Button>
    <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("projects")}>
      <Plus className="w-4 h-4 mr-2" />
      Add Project
    </Button>
  </CardContent>
</Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>

          {/* Blog Posts Tab */}
          <TabsContent value="blog">
            <Card className="glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Blog Posts</CardTitle>
                  <CardDescription>Manage your blog articles</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fixBrokenCoverImages}
                    disabled={isFixingImages}
                    title="Check every post's cover image and replace missing or broken ones"
                  >
                    {isFixingImages ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <ImageOff className="w-4 h-4 mr-2" />
                    )}
                    {isFixingImages ? "Checking..." : "Fix Cover Images"}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={generateBlogPost}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4 mr-2" />
                    )}
                    {isGenerating ? "Generating..." : "AI Generate"}
                  </Button>
                  <BlogPostDialog onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] })} />
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
{blogPosts?.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell className="font-medium">{post.title}</TableCell>
                      <TableCell>
                        <Badge variant={post.published ? "default" : "secondary"}>
                          {post.published ? "Published" : "Draft"}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(post.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex space-x-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => regenerateBlogImage(post.id)}
                            title="Regenerate Image"
                          >
                            <Image className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => deleteBlogPost.mutate(post.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  </TableBody>
                </Table>
                {(!blogPosts || blogPosts.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">No blog posts yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Testimonials Tab */}
          <TabsContent value="testimonials">
            <Card className="glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Testimonials</CardTitle>
                  <CardDescription>Manage client testimonials</CardDescription>
                </div>
                <TestimonialDialog onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] })} />
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Featured</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {testimonials?.map((testimonial) => (
                      <TableRow key={testimonial.id}>
                        <TableCell className="font-medium">{testimonial.name}</TableCell>
                        <TableCell>{testimonial.company}</TableCell>
                        <TableCell>
                          <Badge variant={testimonial.featured ? "default" : "secondary"}>
                            {testimonial.featured ? "Yes" : "No"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <TestimonialDialog
                            testimonial={testimonial}
                            onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] })}
                          />
                          <Button variant="ghost" size="icon" onClick={() => deleteTestimonial.mutate(testimonial.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {(!testimonials || testimonials.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">No testimonials yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects">
            <Card className="glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Projects</CardTitle>
                  <CardDescription>Manage portfolio projects</CardDescription>
                </div>
                <ProjectDialog onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-projects"] })} />
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Featured</TableHead>
                      <TableHead>Case Study</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects?.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell className="font-medium">{project.title}</TableCell>
                        <TableCell>
                          <Badge variant={project.featured ? "default" : "secondary"}>
                            {project.featured ? "Yes" : "No"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={project.has_case_study ? "default" : "secondary"}>
                            {project.has_case_study ? "Yes" : "No"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <ProjectDialog
                            project={project}
                            onSuccess={() => queryClient.invalidateQueries({ queryKey: ["admin-projects"] })}
                          />
                          <Button variant="ghost" size="icon" onClick={() => deleteProject.mutate(project.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {(!projects || projects.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">No projects yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Bookings</CardTitle>
                <CardDescription>Manage consultation bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings?.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{booking.name}</p>
                            <p className="text-sm text-muted-foreground">{booking.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>{(booking.services as any)?.title || "General"}</TableCell>
                        <TableCell>
                          {booking.preferred_date ? new Date(booking.preferred_date).toLocaleDateString() : "TBD"}
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            booking.status === "confirmed" ? "default" :
                            booking.status === "completed" ? "secondary" :
                            booking.status === "cancelled" ? "destructive" : "outline"
                          }>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {booking.status === "pending" && (
                              <>
                                <Button 
                                  size="sm" 
                                  onClick={() => updateBookingStatus.mutate({ id: booking.id, status: "confirmed" })}
                                >
                                  Confirm
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => updateBookingStatus.mutate({ id: booking.id, status: "cancelled" })}
                                >
                                  Cancel
                                </Button>
                              </>
                            )}
                            {booking.status === "confirmed" && (
                              <Button 
                                size="sm"
                                onClick={() => updateBookingStatus.mutate({ id: booking.id, status: "completed" })}
                              >
                                Complete
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {(!bookings || bookings.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">No bookings yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Blog Post Dialog Component
const BlogPostDialog = ({ onSuccess }: { onSuccess: () => void }) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    cover_image: "",
    tags: "",
    read_time: "",
    published: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("blog_posts").insert({
        ...formData,
        tags: formData.tags.split(",").map(t => t.trim()),
        published_at: formData.published ? new Date().toISOString() : null
      });

      if (error) throw error;

      toast({ title: "Blog post created!" });
      setOpen(false);
      onSuccess();
      setFormData({ title: "", slug: "", excerpt: "", content: "", cover_image: "", tags: "", read_time: "", published: false });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Post
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-strong max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Blog Post</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Excerpt</Label>
            <Textarea value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Content (Markdown)</Label>
            <Textarea rows={10} value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Cover Image URL</Label>
              <Input value={formData.cover_image} onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Read Time</Label>
              <Input placeholder="5 min read" value={formData.read_time} onChange={(e) => setFormData({ ...formData, read_time: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Tags (comma separated)</Label>
            <Input placeholder="React, Node.js, TypeScript" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} />
          </div>
          <div className="flex items-center space-x-2">
            <Switch checked={formData.published} onCheckedChange={(checked) => setFormData({ ...formData, published: checked })} />
            <Label>Publish immediately</Label>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Post"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Testimonial Dialog Component
type TestimonialRecord = {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number | null;
  image_url: string | null;
  featured: boolean | null;
};

const emptyTestimonial = {
  name: "",
  role: "",
  company: "",
  content: "",
  rating: 5,
  image_url: "",
  featured: false,
};

const TestimonialDialog = ({
  onSuccess,
  testimonial,
}: {
  onSuccess: () => void;
  testimonial?: TestimonialRecord;
}) => {
  const { toast } = useToast();
  const isEdit = Boolean(testimonial);
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(
    testimonial
      ? {
          name: testimonial.name,
          role: testimonial.role,
          company: testimonial.company,
          content: testimonial.content,
          rating: testimonial.rating ?? 5,
          image_url: testimonial.image_url ?? "",
          featured: testimonial.featured ?? false,
        }
      : emptyTestimonial
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = isEdit
        ? await supabase.from("testimonials").update(formData).eq("id", testimonial!.id)
        : await supabase.from("testimonials").insert(formData);
      if (error) throw error;

      toast({ title: isEdit ? "Testimonial updated!" : "Testimonial created!" });
      setOpen(false);
      onSuccess();
      if (!isEdit) setFormData(emptyTestimonial);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEdit ? (
          <Button variant="ghost" size="icon" aria-label="Edit testimonial">
            <Pencil className="w-4 h-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Testimonial
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-strong">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Testimonial" : "Add Testimonial"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Company</Label>
            <Input value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Testimonial</Label>
            <Textarea rows={4} value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Rating (1-5)</Label>
              <Input type="number" min={1} max={5} value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })} />
            </div>
            <div className="space-y-2">
              <Label>Image URL</Label>
              <Input value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Switch checked={formData.featured} onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })} />
            <Label>Featured testimonial</Label>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Add Testimonial"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Project Dialog Component
type ProjectRecord = {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  url: string | null;
  description: string;
  long_description: string | null;
  hero_image: string | null;
  tech_stack: string[] | null;
  gradient: string | null;
  featured: boolean | null;
  has_case_study: boolean | null;
  display_order: number | null;
};

const emptyProject = {
  title: "",
  slug: "",
  subtitle: "",
  url: "",
  description: "",
  long_description: "",
  hero_image: "",
  tech_stack: "",
  gradient: "from-primary to-accent",
  featured: false,
  has_case_study: false,
  display_order: 0,
};

const ProjectDialog = ({
  onSuccess,
  project,
}: {
  onSuccess: () => void;
  project?: ProjectRecord;
}) => {
  const { toast } = useToast();
  const isEdit = Boolean(project);
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(
    project
      ? {
          title: project.title,
          slug: project.slug,
          subtitle: project.subtitle,
          url: project.url ?? "",
          description: project.description,
          long_description: project.long_description ?? "",
          hero_image: project.hero_image ?? "",
          tech_stack: (project.tech_stack ?? []).join(", "),
          gradient: project.gradient ?? "from-primary to-accent",
          featured: project.featured ?? false,
          has_case_study: project.has_case_study ?? false,
          display_order: project.display_order ?? 0,
        }
      : emptyProject
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        tech_stack: formData.tech_stack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const { error } = isEdit
        ? await supabase.from("projects").update(payload).eq("id", project!.id)
        : await supabase.from("projects").insert(payload);
      if (error) throw error;

      toast({ title: isEdit ? "Project updated!" : "Project created!" });
      setOpen(false);
      onSuccess();
      if (!isEdit) setFormData(emptyProject);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEdit ? (
          <Button variant="ghost" size="icon" aria-label="Edit project">
            <Pencil className="w-4 h-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-strong max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Project" : "Add Project"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Subtitle</Label>
              <Input value={formData.subtitle} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>URL</Label>
              <Input placeholder="example.com" value={formData.url} onChange={(e) => setFormData({ ...formData, url: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Long Description</Label>
            <Textarea rows={4} value={formData.long_description} onChange={(e) => setFormData({ ...formData, long_description: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Hero Image URL</Label>
              <Input value={formData.hero_image} onChange={(e) => setFormData({ ...formData, hero_image: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Gradient</Label>
              <Input placeholder="from-primary to-accent" value={formData.gradient} onChange={(e) => setFormData({ ...formData, gradient: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tech Stack (comma separated)</Label>
              <Input placeholder="React, Node.js, MySQL" value={formData.tech_stack} onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Display Order</Label>
              <Input type="number" value={formData.display_order} onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })} />
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center space-x-2">
              <Switch checked={formData.featured} onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })} />
              <Label>Featured</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch checked={formData.has_case_study} onCheckedChange={(checked) => setFormData({ ...formData, has_case_study: checked })} />
              <Label>Has Case Study</Label>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Add Project"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Admin;
