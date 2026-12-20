const CTR_ORIENTED_SEO_RULES = [
  "Write a clear SEO title that promises a specific outcome, comparison, or answer.",
  "Write a meta description that explains the practical benefit instead of repeating the title.",
  "Avoid vague titles, clickbait, excessive punctuation, and keyword stuffing.",
  "Match the title and description to the actual search intent and article content.",
];

const TOPIC_HUBS_ALLOWED = ["postgresql", "aws-serverless", "mobile", "kenya-tech"] as const;


const SEARCH_SIGNAL_TOPICS = [
  {
    topic: "PostgreSQL query optimization",
    primaryKeyword: "improve query performance postgresql",
    intent: "problem-solving",
    priority: 1,
    relatedSlugs: ["postgresql-query-optimization-a-step-by-step-guide-to-faster-performance"],
  },
  {
    topic: "Kenya tech startup ecosystem",
    primaryKeyword: "kenya tech startup ecosystem",
    intent: "market research",
    priority: 1,
    relatedSlugs: ["kenyan-tech-ecosystem-and-opportunities"],
  },
  {
    topic: "API security",
    primaryKeyword: "api security best practices",
    intent: "problem-solving",
    priority: 2,
    relatedSlugs: ["api-security-preventing-common-vulnerabilities-2"],
  },
  {
    topic: "MySQL to PostgreSQL migration",
    primaryKeyword: "mysql to postgresql data migration",
    intent: "migration guide",
    priority: 1,
    relatedSlugs: ["small-steps-to-big-data-a-guide-to-mysql-to-postgresql-migration-strategy"],
  },
  {
    topic: "Next.js vs Vite",
    primaryKeyword: "next js vs vite",
    intent: "comparison",
    priority: 2,
    relatedSlugs: ["next-js-vs-vite-choosing-the-right-tool-for-your-next-web-app-1775402437163"],
  },
];


const TOPIC_HUB_MAP: Record<string, string> = {
  PostgreSQL: "postgresql",
  MySQL: "postgresql",
  "Database Optimization": "postgresql",
  AWS: "aws-serverless",
  Serverless: "aws-serverless",
  Lambda: "aws-serverless",
  "React Native": "mobile",
  Flutter: "mobile",
  Kenya: "kenya-tech",
};

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://samuelmuthui.top",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function quotePostgrestFilterValue(value: string): string {
  const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return `"${escaped}"`;
}

const PRIORITY_TOPIC_HINTS = SEARCH_SIGNAL_TOPICS.map((item) => item.primaryKeyword).join(", ");

// - Add a short FAQ section only when it answers real questions raised by the article topic; do not fabricate FAQs merely for schema.
// - The opening paragraph should answer the primary search intent directly before background context.
// - Use at least one concrete example, command, code fragment, comparison, or practical scenario when the topic supports it.

const TOPICS = [
  "Building RESTful APIs with Node.js and Express",
  "React Performance Optimization Techniques",
  "TypeScript Advanced Patterns and Best Practices",
  "Integrating M-Pesa Payments in Web Applications",
  "AWS Lambda and Serverless Architecture",
  "PostgreSQL Query Optimization",
  "Real-time Applications with WebSockets",
  "Authentication and Authorization Best Practices",
  "Docker and Container Orchestration for Developers",
  "CI/CD Pipelines with GitHub Actions",
  "Next.js vs Vite: Choosing the Right Tool",
  "Database Design Patterns for Scalable Apps",
  "CSS Grid and Flexbox Layout Mastery",
  "API Security: Preventing Common Vulnerabilities",
  "State Management in Modern React Apps",
  "Building Progressive Web Apps (PWAs)",
  "GraphQL vs REST: When to Use Which",
  "Tailwind CSS Tips for Production Apps",
  "MySQL to PostgreSQL Migration Strategies",
  "Monitoring and Logging for Production Apps",
  "Building E-commerce Platforms with React",
  "Mobile-First Design Principles",
  "Caching Strategies for Web Applications",
  "Microservices Architecture Patterns",
  "Testing Strategies for Full Stack Applications",
  "Deploying to AWS EC2 with cPanel",
  "Building Dashboards with React and Chart.js",
  "SEO Optimization for Single Page Applications",
  "Working with Supabase for Backend Development",
  "Kenyan Tech Ecosystem and Opportunities",
  "PHP vs Node.js: Choosing the Right Backend for Your Project",
  "Modern PHP Development: Composer, PSR Standards, and Frameworks",
  "Building a Custom PHP Backend with MySQL",
  "Migrating a Legacy PHP Application to Modern Practices",
  "Web Design Principles That Improve Conversion Rates",
  "Responsive Web Design: A Practical Developer's Guide",
  "From Wireframe to Website: A Web Design Workflow",
  "Choosing the Right Web Hosting for Your Business",
  "Web Hosting Explained: Shared, VPS, and Cloud Compared",
  "Setting Up SSL, DNS, and Domains for a New Website",
  "Full-Stack Web Development: What It Actually Involves",
  "How Much Does Full-Stack Web Development Cost in 2026",
  "Web Development vs Web Design: What's the Difference",
  "Building Cross-Platform Mobile Apps with React Native",
  "React Native vs Flutter: A Developer's Comparison",
  "Designing REST APIs Developers Actually Want to Use",
  "Database Administration Basics Every Developer Should Know",
  "Setting Up a CI/CD Pipeline from Scratch with Docker",
  "What Does a Full-Stack Software Developer Do Day to Day",
  "Integrating the M-Pesa Daraja API into a Kenyan E-commerce Web App",
  "How Kenyan SMEs Can Use SEO and Digital Marketing to Win Local Customers",
  "Building for Kenya: Performance and Data-Cost Optimisation for Low-Bandwidth Users",
  "Kenya Data Protection Act Compliance for Startups Collecting Customer Data Online",
  "Choosing Between Safaricom, Airtel and Local Cloud Hosting for Kenyan Web Apps",
  "Digitising a Kenyan Small Business: From WhatsApp Orders to a Real Web Platform",
];


function normalizeTitleTokens(title: string): Set<string> {
  const stopWords = new Set(["the","a","an","and","of","to","in","for","on","with","how","what","is","vs","from"]);
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(word => word && !stopWords.has(word) && word.length > 2)
  );
}

function titleSimilarity(a: string, b: string): number {
  const ta = normalizeTitleTokens(a);
  const tb = normalizeTitleTokens(b);
  if (!ta.size || !tb.size) return 0;
  let intersection = 0;
  ta.forEach(token => { if (tb.has(token)) intersection++; });
  const union = new Set([...ta, ...tb]).size;
  return union ? intersection / union : 0;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}



// - Include 2-4 contextual internal links to relevant existing articles or topic hubs when those destinations are available. Do not invent URLs.
// - When a topic already maps to an existing topic hub, treat that hub as the primary internal-link target.

function normalizeSeoTitle(value: string, fallback: string): string {
  let title = (value || fallback).replace(/\s+/g, " ").trim();
  if (title.length > 70) title = title.slice(0, 67).replace(/\s+\S*$/, "") + "...";
  if (title.length < 25) title = fallback.slice(0, 67).trim();
  return title;
}

function normalizeMetaDescription(value: string, fallback: string): string {
  let description = (value || fallback).replace(/\s+/g, " ").trim();
  if (description.length > 180) description = description.slice(0, 177).replace(/\s+\S*$/, "") + "...";
  if (description.length < 110) {
    const extra = " Practical examples and implementation guidance are included.";
    description = (description + extra).slice(0, 180);
  }
  return description;
}

async function generateUniqueSlug(
  title: string,
  supabase: ReturnType<typeof createClient>
): Promise<string> {
  const base = slugify(title);
  const { data: existing } = await supabase
    .from("blog_posts")
    .select("slug")
    .like("slug", `${base}%`);

  const existingSlugs = new Set((existing || []).map((row: any) => row.slug));
  if (!existingSlugs.has(base)) return base;

  let suffix = 2;
  while (existingSlugs.has(`${base}-${suffix}`)) suffix++;
  return `${base}-${suffix}`;
}

function calculateReadTime(content: string): string {
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
}

function generateImagePrompt(title: string, tags: string[]): string {
  const titleWords = title.toLowerCase().split(/\s+/);
  const allWords = [...titleWords, ...tags.map(tag => tag.toLowerCase())];

  const techDomains: Record<string, { elements: string[], colors: string[] }> = {
    'react': { elements: ['react logo', 'component diagram', 'virtual dom', 'jsx syntax'], colors: ['#61DAFB', '#000000', '#FFFFFF'] },
    'javascript': { elements: ['javascript logo', 'code snippets', 'es6 syntax'], colors: ['#F7DF1E', '#000000', '#FFFFFF'] },
    'typescript': { elements: ['typescript logo', 'type annotations', 'interface diagrams'], colors: ['#007ACC', '#FFFFFF', '#000000'] },
    'nodejs': { elements: ['nodejs logo', 'server diagram', 'npm packages'], colors: ['#339933', '#FFFFFF', '#000000'] },
    'python': { elements: ['python logo', 'code snippets', 'data structures'], colors: ['#3776AB', '#FFFFFF', '#000000'] },
    'aws': { elements: ['aws logo', 'cloud architecture', 'server icons'], colors: ['#FF9900', '#FFFFFF', '#000000'] },
    'docker': { elements: ['docker logo', 'containers', 'whale imagery'], colors: ['#2496ED', '#FFFFFF', '#000000'] },
    'kubernetes': { elements: ['kubernetes logo', 'helm charts', 'cluster diagram'], colors: ['#326CE5', '#FFFFFF', '#000000'] },
    'mysql': { elements: ['mysql logo', 'database tables', 'sql queries'], colors: ['#005C84', '#FFFFFF', '#000000'] },
    'postgresql': { elements: ['postgresql logo', 'elephant', 'relational diagram'], colors: ['#336791', '#FFFFFF', '#000000'] },
    'mongodb': { elements: ['mongodb logo', 'document structure', 'nosql'], colors: ['#47A248', '#FFFFFF', '#000000'] },
    'html': { elements: ['html5 logo', 'web page structure', 'tags'], colors: ['#E34F26', '#FFFFFF', '#000000'] },
    'css': { elements: ['css3 logo', 'flexbox grid', 'animation'], colors: ['#1572B6', '#FFFFFF', '#000000'] },
    'react native': { elements: ['react native logo', 'mobile apps', 'cross platform'], colors: ['#61DAFB', '#000000', '#FFFFFF'] },
    'flutter': { elements: ['flutter logo', 'dart code', 'widgets'], colors: ['#02569B', '#FFFFFF', '#000000'] },
    'sql': { elements: ['database tables', 'queries', 'erd diagrams'], colors: ['#005C84', '#FFFFFF', '#000000'] },
    'nosql': { elements: ['document databases', 'key-value', 'wide column'], colors: ['#47A248', '#FFFFFF', '#000000'] },
    'machine learning': { elements: ['neural networks', 'data charts', 'algorithms'], colors: ['#FF6F00', '#FFFFFF', '#000000'] },
    'ai': { elements: ['robotics', 'neural networks', 'data flows'], colors: ['#FF6F00', '#FFFFFF', '#000000'] },
    'cybersecurity': { elements: ['shields', 'locks', 'security codes'], colors: ['#FF6B6B', '#FFFFFF', '#000000'] },
    'devops': { elements: ['pipelines', 'containers', 'cloud'], colors: ['#FF6B6B', '#FFFFFF', '#000000'] },
    'testing': { elements: ['test tubes', 'checkmarks', 'bugs'], colors: ['#4ECDC4', '#FFFFFF', '#000000'] },
    'design': { elements: ['palettes', 'wireframes', 'typography'], colors: ['#FF6B9D', '#FFFFFF', '#000000'] },
    'mobile': { elements: ['smartphones', 'apps', 'responsive design'], colors: ['#4ECDC4', '#FFFFFF', '#000000'] },
    'default': { elements: ['code snippets', 'circuit patterns', 'abstract tech'], colors: ['#4ECDC4', '#FF6B6B', '#45B7D1'] }
  };

  const relevantDomains: string[] = [];
  allWords.forEach(word => {
    Object.keys(techDomains).forEach(domain => {
      if (word.includes(domain) || domain.includes(word)) {
        relevantDomains.push(domain);
      }
    });
  });

  const domains = relevantDomains.length > 0 ? [...new Set(relevantDomains)] : ['default'];

  const elements: string[] = [];
  const colors: string[] = [];
  domains.forEach(domain => {
    if (techDomains[domain]) {
      elements.push(...techDomains[domain].elements);
      colors.push(...techDomains[domain].colors);
    }
  });

  const uniqueElements = [...new Set(elements)].slice(0, 5);
  const uniqueColors = [...new Set(colors)].slice(0, 5);

  const style = title.toLowerCase().includes('tutorial') || title.toLowerCase().includes('guide')
    ? 'educational and instructional'
    : title.toLowerCase().includes('advanced') || title.toLowerCase().includes('expert')
      ? 'sophisticated and technical'
      : 'modern and professional';

  let prompt = `Create a professional tech blog cover image for: "${title}". `;
  if (uniqueElements.length > 0) {
    prompt += `Include visual elements like: ${uniqueElements.join(', ')}. `;
  }
  if (uniqueColors.length > 0) {
    prompt += `Use colors: ${uniqueColors.map(c => c.toUpperCase()).join(', ')}. `;
  }
  prompt += `Style: ${style}, clean, modern tech aesthetic. `;
  prompt += `Background: dark or gradient with tech patterns. `;
  prompt += `Foreground: clear, readable space for title overlay (leave center/top area clear). `;
  prompt += `NO text in the actual image. NO watermarks. NO logos unless they're part of the tech being discussed. `;
  prompt += `High quality, suitable for blog header, 1200x630px aspect ratio.`;

  return prompt;
}

async function verifyAdmin(req: Request): Promise<boolean> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return false;

  const authClient = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } }
  );

  const token = authHeader.replace("Bearer ", "");
  const { data: claimsData, error: claimsError } = await authClient.auth.getUser(token);
  if (claimsError || !claimsData?.user) return false;

  const { data: roleData } = await authClient
    .from("user_roles")
    .select("role")
    .eq("user_id", claimsData.user.id)
    .eq("role", "admin")
    .maybeSingle();

  return !!roleData;
}

async function generateCoverImage(
  title: string,
  tags: string[],
  LOVABLE_API_KEY: string,
  supabase: ReturnType<typeof createClient>
): Promise<string | null> {
  try {
    const prompt = generateImagePrompt(title, tags);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3.1-flash-image-preview",
        messages: [{ role: "user", content: prompt }],
        modalities: ["image", "text"],
      }),
    });

    if (!response.ok) {
      console.error("Image generation failed:", response.status);
      return null;
    }

    const data = await response.json();
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    if (!imageUrl) {
      console.error("No image in AI response");
      return null;
    }

    // Extract base64 data and upload to storage
    const base64Data = imageUrl.replace(/^data:image\/\w+;base64,/, "");
    const imageBytes = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0));
    const fileName = `cover-${Date.now()}.png`;

    const { error: uploadError } = await supabase.storage
      .from("blog-covers")
      .upload(fileName, imageBytes, { contentType: "image/png", upsert: false });

    if (uploadError) {
      console.error("Upload error:", uploadError.message);
      return null;
    }

    const { data: publicUrl } = supabase.storage.from("blog-covers").getPublicUrl(fileName);
    console.log("Cover image generated:", publicUrl.publicUrl);
    return publicUrl.publicUrl;
  } catch (err) {
    console.error("Cover image generation error:", err);
    return null;
  }
}

async function searchUnsplashImage(title: string, tags: string[], apiKey: string): Promise<string | null> {
  try {
    const query = [title, ...tags].slice(0, 3).join(",");
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=5&orientation=landscape`;
    const response = await fetch(url, {
      headers: { Authorization: `Client-ID ${apiKey}` },
    });

    if (!response.ok) {
      console.error("Unsplash search failed:", response.status);
      return null;
    }

    const data = await response.json();
    const photo = data.results?.[0];
    return photo?.urls?.regular || photo?.urls?.full || null;
  } catch (err) {
    console.error("Unsplash search error:", err);
    return null;
  }
}

async function searchPexelsImage(title: string, tags: string[], apiKey: string): Promise<string | null> {
  try {
    const query = [title, ...tags].slice(0, 3).join(",");
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5&orientation=landscape`;
    const response = await fetch(url, {
      headers: { Authorization: apiKey },
    });

    if (!response.ok) {
      console.error("Pexels search failed:", response.status);
      return null;
    }

    const data = await response.json();
    const photo = data.photos?.[0];
    return photo?.src?.large || photo?.src?.original || null;
  } catch (err) {
    console.error("Pexels search error:", err);
    return null;
  }
}

async function downloadImageAndUpload(imageUrl: string, supabase: ReturnType<typeof createClient>): Promise<string | null> {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) return null;
    const blob = await response.blob();
    const buffer = new Uint8Array(await response.arrayBuffer());
    const fileName = `cover-${Date.now()}.jpg`;

    const { error: uploadError } = await supabase.storage
      .from("blog-covers")
      .upload(fileName, buffer, { contentType: "image/jpeg", upsert: false });

    if (uploadError) return null;
    const { data: publicUrl } = supabase.storage.from("blog-covers").getPublicUrl(fileName);
    return publicUrl.publicUrl;
  } catch (err) {
    console.error("Image download/upload error:", err);
    return null;
  }
}

async function generateCoverImageWithFallback(
  title: string,
  tags: string[],
  LOVABLE_API_KEY: string,
  supabase: ReturnType<typeof createClient>
): Promise<string | null> {
  const aiGenerated = await generateCoverImage(title, tags, LOVABLE_API_KEY, supabase);
  if (aiGenerated) return aiGenerated;

  const UNSPLASH_API_KEY = Deno.env.get("UNSPLASH_API_KEY");
  const PEXELS_API_KEY = Deno.env.get("PEXELS_API_KEY");

  if (UNSPLASH_API_KEY) {
    const unsplashImageUrl = await searchUnsplashImage(title, tags, UNSPLASH_API_KEY);
    if (unsplashImageUrl) {
      const uploaded = await downloadImageAndUpload(unsplashImageUrl, supabase);
      if (uploaded) {
        console.log("Cover image sourced from Unsplash:", uploaded);
        return uploaded;
      }
    }
  }

  if (PEXELS_API_KEY) {
    const pexelsImageUrl = await searchPexelsImage(title, tags, PEXELS_API_KEY);
    if (pexelsImageUrl) {
      const uploaded = await downloadImageAndUpload(pexelsImageUrl, supabase);
      if (uploaded) {
        console.log("Cover image sourced from Pexels:", uploaded);
        return uploaded;
      }
    }
  }

  return null;
}

// Deterministic Unsplash pool fallback so a post never ends up without a cover.
const COVER_POOL = [
  "photo-1555066931-4365d14bab8c","photo-1516116216624-53e697fedbea","photo-1563013544-824ae1b704d3",
  "photo-1544383835-bda2bc66a55d","photo-1451187580459-43490279c0fa","photo-1551288049-bebda4e38f71",
  "photo-1461749280684-dccba630e2f6","photo-1518770660439-4636190af475","photo-1487058792275-0ad4aaf24ca7",
  "photo-1498050108023-c5249f4df085","photo-1504384308090-c894fdcc538d","photo-1533750349088-cd871a92f312",
  "photo-1526379095098-d400fd0bf935","photo-1573164713988-8665fc963095","photo-1591696205602-2f950c417cb9",
  "photo-1581091226825-a6a2a5aee158","photo-1522071820081-009f0129c71c","photo-1517180102446-f3ece451e9d8",
  "photo-1502945015378-0e284ca1a5be","photo-1555949963-aa79dcee981c","photo-1607252650355-f7fd0460ccdb",
  "photo-1542831371-29b0f74f9713","photo-1454165804606-c3d57bc86b40","photo-1460925895917-afdab827c52f",
];

function poolCoverImage(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const pid = COVER_POOL[Math.abs(h) % COVER_POOL.length];
  return `https://images.unsplash.com/${pid}?w=1200&h=630&fit=crop&q=80`;
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { postId, regenerateImage } = body;
    const isCronTrigger = typeof body.trigger === "string" && body.trigger.startsWith("cron-");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    if (isCronTrigger) {
      const cronSecret = Deno.env.get("BLOG_CRON_SECRET")?.trim();
      const provided = req.headers.get("x-blog-cron-secret") || "";
      // The cron job reads its secret from a private table; this RPC compares
      // server-side so the value never appears in the job definition or client code.
      const { data: dbSecretOk } = await supabase.rpc("verify_blog_cron_secret", { _provided: provided });
      const envSecretOk = cronSecret && provided === cronSecret;
      if (!dbSecretOk && !envSecretOk) {
        return new Response(JSON.stringify({ error: "Unauthorized cron trigger" }), {
          status: 401,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        });
      }
    } else {
      const isAdmin = await verifyAdmin(req);
      if (!isAdmin) {
        return new Response(
          JSON.stringify({ error: "Unauthorized" }),
          { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    // Handle image regeneration request
    if (postId && regenerateImage) {
      const { data: post, error: fetchError } = await supabase
        .from("blog_posts")
        .select("title, tags, cover_image")
        .eq("id", postId)
        .single();

      if (fetchError) throw fetchError;
      if (!post) {
        return new Response(
          JSON.stringify({ error: "Post not found" }),
          { status: 404, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }

      const newImageUrl = await generateCoverImageWithFallback(
        post.title,
        Array.isArray(post.tags) ? post.tags : [],
        LOVABLE_API_KEY,
        supabase
      );

      const resolvedImageUrl = newImageUrl ?? poolCoverImage(post.title as string);
      if (!resolvedImageUrl) {
        return new Response(
          JSON.stringify({ error: "Failed to generate image" }),
          { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }

      const { error: updateError } = await supabase
        .from("blog_posts")
        .update({ cover_image: resolvedImageUrl })
        .eq("id", postId);

      if (updateError) throw updateError;

      return new Response(
        JSON.stringify({ success: true, message: "Image regenerated successfully", imageUrl: resolvedImageUrl }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (isCronTrigger) {
      // Throttle: never generate more than one automated post per 2.5 hours,
      // even if the endpoint is spammed (anon key alone is public).
      const { data: recent } = await supabase
        .from("blog_posts")
        .select("id")
        .not("source_topic", "is", null)
        .gte("created_at", new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString())
        .limit(1);
      if (recent && recent.length > 0) {
        return new Response(
          JSON.stringify({ success: true, skipped: true, reason: "throttled" }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }
    }

    const { data: existingPosts } = await supabase
      .from("blog_posts")
      .select("title,slug,source_topic");
    const usedTopics = new Set((existingPosts || []).map((p: any) => p.source_topic).filter(Boolean));
    const unusedTopics = TOPICS.filter((t) => !usedTopics.has(t));
    const topicPool = unusedTopics.length > 0 ? unusedTopics : TOPICS;
    // An explicitly requested topic (admin dashboard input) always wins.
    const requestedTopic = typeof body.topic === "string" ? body.topic.trim() : "";
    const topic = requestedTopic || topicPool[Math.floor(Math.random() * topicPool.length)];
    console.log(`Generating blog post about: "${topic}" (trigger: ${body.trigger || "manual"})`);

    const systemPrompt = `You are a senior full-stack developer named Samuel Mwaniki Muthui writing technical blog posts. Write in first person, sharing practical experience. Use markdown formatting with code examples. Posts should be 1200-1800 words, educational and actionable. Include real-world scenarios from building web apps in the Kenyan tech ecosystem when relevant. Each post must target one clear search intent, have a specific primary keyword, avoid generic filler, and be substantially different from existing posts.`;
    const userPrompt = `Write a detailed, high-quality technical blog post about: "${topic}". Include:
- A compelling introduction with a real-world problem
- Multiple sections with clear headings
- At least 3 practical code examples
- Best practices and common pitfalls
- A conclusion with actionable takeaways
- One primary search intent and one primary keyword
- A title that matches the search intent naturally
- No invented benchmarks, client claims, traffic numbers, prices, or first-hand experiences you cannot substantiate
- Do not repeat or lightly rewrite an existing article topic`;

    const tools = [
      {
        type: "function",
        function: {
          name: "create_blog_post",
          description: "Create a structured blog post with all required fields.",
          parameters: {
            type: "object",
            properties: {
              title: { type: "string", description: "Engaging search-intent-aligned blog post title, ideally 50-65 characters" },
              excerpt: { type: "string", description: "Unique meta description style summary, 140-165 characters" },
              content: { type: "string", description: "Full blog post content in markdown, 1200-1800 words, with one opening H1 that matches the title or no H1" },
              tags: { type: "array", items: { type: "string" }, description: "3-5 relevant topic tags" },
              topic_hub: { type: "string", description: "One topical hub this article belongs to (e.g. web-development, databases, devops, payments, career)" },
              primary_keyword: { type: "string", description: "One primary search phrase the article directly answers" },
            },
            required: ["title", "excerpt", "content", "tags", "primary_keyword"],
            additionalProperties: false,
          },
        },
      },
    ];

    const providers = [
      {
        name: "lovable",
        url: "https://ai.gateway.lovable.dev/v1/chat/completions",
        key: LOVABLE_API_KEY,
        model: "google/gemini-2.5-flash",
        extraHeaders: {} as Record<string, string>,
        toolRequired: true
      },
      {
        name: "gemini",
        url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
        key: Deno.env.get("GEMINI_API_KEY"),
        model: "gemini-2.0-flash",
        extraHeaders: {} as Record<string, string>,
        toolRequired: true
      },
      {
        name: "groq",
        url: "https://api.groq.com/openai/v1/chat/completions",
        key: Deno.env.get("GROQ_API_KEY"),
        model: "llama-3.3-70b-versatile",
        extraHeaders: {} as Record<string, string>,
        toolRequired: false
      },
      ...[
        "openai/gpt-oss-120b:free",
        "meta-llama/llama-3.3-70b-instruct:free",
        "qwen/qwen3-next-80b-a3b-instruct:free",
        "google/gemma-4-31b-it:free",
        "nvidia/nemotron-3-super-120b-a12b:free",
        "qwen/qwen3-coder:free",
        "openai/gpt-oss-20b:free",
      ].map((model) => ({
        name: `openrouter:${model}`,
        url: "https://openrouter.ai/api/v1/chat/completions",
        key: Deno.env.get("OPENROUTER_API_KEY"),
        model,
        extraHeaders: {
          "HTTP-Referer": "https://samuelmuthui.top",
          "X-Title": "Samuel Muthui Blog",
        },
        toolRequired: true,
      })),
    ].filter((p) => !!p.key);

    let args: any = null;
    let lastErr = "";
    let usedProvider = "";
    for (const p of providers) {
      try {
        console.log(`Trying provider: ${p.name} (${p.model})`);
        const resp = await fetch(p.url, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${p.key}`,
            "Content-Type": "application/json",
            ...p.extraHeaders,
          },
          body: JSON.stringify({
            model: p.model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            tools,
            ...(p.toolRequired ? { tool_choice: "required" } : {}),
          }),
        });

        if (!resp.ok) {
          const t = await resp.text();
          lastErr = `${p.name} ${resp.status}: ${t.slice(0, 200)}`;
          console.warn(lastErr);
          continue;
        }

        const data = await resp.json();
        const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
        if (!toolCall) {
          const content = data.choices?.[0]?.message?.content;
          if (content) {
            try {
              args = JSON.parse(content);
              usedProvider = p.name;
              console.log(`Provider ${p.name} succeeded via direct content`);
              break;
            } catch {
              lastErr = `${p.name}: no tool_call and bad content`;
              console.warn(lastErr);
              continue;
            }
          }
          lastErr = `${p.name}: no tool_call in response`;
          console.warn(lastErr);
          continue;
        }
        args = JSON.parse(toolCall.function.arguments);
        usedProvider = p.name;
        console.log(`Provider ${p.name} succeeded`);
        break;
      } catch (err: any) {
        lastErr = `${p.name} threw: ${err.message}`;
        console.warn(lastErr);
      }
    }

    if (!args) throw new Error(`All AI providers failed. Last error: ${lastErr}`);

    const { title, excerpt, content, tags, primary_keyword } = args;

    const normalizedTitle = String(title || "").trim();
    let normalizedExcerpt = String(excerpt || "").trim();
    const normalizedContent = String(content || "").trim();
    const normalizedKeyword = String(primary_keyword || "").trim();

    if (normalizedTitle.length < 25 || normalizedTitle.length > 90) {
      throw new Error("Generated title length is outside the allowed range.");
    }

    // Auto-repair excerpt length (110-180) instead of discarding a good article:
    // trim overly long excerpts at a sentence boundary, extend short ones with
    // the article's opening text.
    if (normalizedExcerpt.length > 180) {
      const cut = normalizedExcerpt.slice(0, 180);
      const lastStop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
      normalizedExcerpt = (lastStop >= 110 ? cut.slice(0, lastStop + 1) : cut.slice(0, 177).trimEnd() + "...");
    }
    if (normalizedExcerpt.length < 110) {
      const plain = normalizedContent.replace(/<[^>]+>/g, " ").replace(/[#*`>\-]/g, " ").replace(/\s+/g, " ").trim();
      const filler = plain.slice(0, 220).replace(normalizedExcerpt, "").trim();
      normalizedExcerpt = `${normalizedExcerpt} ${filler}`.replace(/\s+/g, " ").trim();
      if (normalizedExcerpt.length > 180) {
        normalizedExcerpt = normalizedExcerpt.slice(0, 177).trimEnd() + "...";
      }
    }
    if (normalizedExcerpt.length < 110 || normalizedExcerpt.length > 180) {
      throw new Error("Generated excerpt/meta description length is outside the allowed range.");
    }

    const wordCount = normalizedContent.split(/\s+/).filter(Boolean).length;
    if (wordCount < 1000) {
      throw new Error(`Generated article is too short (${wordCount} words).`);
    }

    const { data: similarPosts } = await supabase
      .from("blog_posts")
      .select("id,title,slug,source_topic,primary_keyword")
      .eq("published", true)
      .or(`source_topic.eq.${quotePostgrestFilterValue(topic)},primary_keyword.eq.${quotePostgrestFilterValue(normalizedKeyword)}`)
      .limit(100);

    const highlySimilar = (similarPosts || []).find((existing: any) => {
      // Title similarity only: all seed topics are intentionally re-covered over time,
      // so a shared primary keyword must not block fresh angles on the same topic.
      return titleSimilarity(normalizedTitle, String(existing.title || "")) >= 0.68;
    });

    if (highlySimilar) {
      throw new Error(
        `A substantially similar published article already exists: ${highlySimilar.slug || highlySimilar.title}`
      );
    }

    // Generate cover image in parallel with slug/readtime calculation
    const coverImagePromise = generateCoverImageWithFallback(title, tags, LOVABLE_API_KEY, supabase);

    const slugPromise = generateUniqueSlug(title, supabase);
    const readTime = calculateReadTime(content);

    const [coverImage, slug] = await Promise.all([coverImagePromise, slugPromise]);
    // Auto-publish by default; only keep drafts when explicitly disabled.
    const shouldPublish = Deno.env.get("AUTO_PUBLISH_GENERATED_POSTS")?.trim().toLowerCase() !== "false";

    const { error: insertError } = await supabase.from("blog_posts").insert({
      title: normalizedTitle,
      slug,
      excerpt: normalizedExcerpt,
      content: normalizedContent,
      tags,
      source_topic: topic,
      primary_keyword: normalizedKeyword,
      seo_title: normalizeSeoTitle(normalizedTitle, normalizedTitle),
      meta_description: normalizeMetaDescription(normalizedExcerpt, normalizedExcerpt),
      canonical_url: `https://samuelmuthui.top/blog/${slug}`,
      read_time: readTime,
      cover_image: coverImage ?? poolCoverImage(slug),
      published: shouldPublish,
      published_at: shouldPublish ? new Date().toISOString() : null,
    });

    if (insertError) throw insertError;

    console.log(`Blog post generated as draft: "${title}" (${readTime}) cover: ${coverImage ? "yes" : "no"}`);

    return new Response(
      JSON.stringify({ success: true, title: normalizedTitle, slug, hasCoverImage: !!coverImage, published: shouldPublish }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error generating blog post:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to generate blog post" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});