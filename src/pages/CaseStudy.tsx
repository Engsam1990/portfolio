import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ExternalLink, 
  Users, 
  Database, 
  CreditCard, 
  Globe, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  Code,
  Server,
  Layers,
  Clock,
  Target
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  url: string;
  heroImage: string;
  overview: string;
  duration: string;
  role: string;
  team: string;
  metrics: { icon: typeof Users; value: string; label: string }[];
  techStack: {
    frontend: string[];
    backend: string[];
    database: string[];
    infrastructure: string[];
    integrations: string[];
  };
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  outcomes: { metric: string; value: string; description: string }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  gradient: string;
}

const caseStudies: Record<string, CaseStudy> = {
  truehearted: {
    slug: "truehearted",
    title: "TrueHearted",
    subtitle: "Dating & Social Platform",
    url: "truehearted.co.ke",
    heroImage: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=1200&h=600&fit=crop",
    overview: "TrueHearted is a comprehensive dating web application built from the ground up to serve the Kenyan market. The platform features sophisticated user matching algorithms, real-time messaging, premium subscription tiers with PayPal integration, and a robust admin dashboard for platform management.",
    duration: "6 months",
    role: "Lead Full-Stack Developer",
    team: "Solo developer with client collaboration",
    metrics: [
      { icon: Users, value: "50K+", label: "Active Users" },
      { icon: CreditCard, value: "5K+", label: "Transactions" },
      { icon: Database, value: "1M+", label: "Messages Sent" },
      { icon: TrendingUp, value: "40%", label: "Month-over-Month Growth" },
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      backend: ["Node.js", "Express.js", "JWT Authentication", "Socket.io"],
      database: ["MySQL", "Redis (Caching)"],
      infrastructure: ["AWS EC2", "Nginx", "PM2", "SSL/TLS"],
      integrations: ["PayPal API", "Webhooks", "Email (Nodemailer)", "SMS Gateway"],
    },
    challenges: [
      {
        title: "Real-time Messaging at Scale",
        description: "Building a chat system that could handle thousands of concurrent connections while maintaining message delivery guarantees and read receipts.",
      },
      {
        title: "Payment Security & Compliance",
        description: "Implementing PayPal integration with proper webhook verification, handling edge cases like failed payments, and maintaining transaction logs for reconciliation.",
      },
      {
        title: "User Matching Algorithm",
        description: "Developing an intelligent matching system that considers user preferences, location, interests, and interaction history to suggest compatible matches.",
      },
      {
        title: "Performance Optimization",
        description: "Ensuring fast load times and smooth interactions even with 50K+ users and millions of database records.",
      },
    ],
    solutions: [
      {
        title: "Socket.io with Redis Adapter",
        description: "Implemented Socket.io for real-time messaging with Redis adapter for horizontal scaling. Added message queuing for guaranteed delivery and efficient connection management.",
      },
      {
        title: "Robust Payment Pipeline",
        description: "Built a comprehensive payment system with webhook signature verification, idempotency keys, automatic retry logic, and detailed transaction logging for audit trails.",
      },
      {
        title: "Weighted Scoring Algorithm",
        description: "Created a multi-factor matching algorithm that weights compatibility scores based on shared interests, location proximity, activity levels, and mutual interaction patterns.",
      },
      {
        title: "Aggressive Caching Strategy",
        description: "Implemented Redis caching for frequently accessed data, database query optimization with proper indexing, and lazy loading for images and non-critical content.",
      },
    ],
    outcomes: [
      { metric: "User Growth", value: "50,000+", description: "Active registered users within first year" },
      { metric: "Revenue", value: "40%", description: "Month-over-month revenue growth" },
      { metric: "Uptime", value: "99.9%", description: "Platform availability maintained" },
      { metric: "Response Time", value: "<200ms", description: "Average API response time" },
    ],
    gradient: "from-rose-500 via-pink-500 to-purple-500",
  },
  originhomes: {
    slug: "originhomes",
    title: "Origin Homes",
    subtitle: "Real Estate Property Platform",
    url: "originhomes.co.ke",
    heroImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=600&fit=crop",
    overview: "Origin Homes is a premium real estate listing platform serving the Kenyan market. It enables buyers and renters to browse, search, and filter premium homes, apartments, and commercial spaces across Nairobi's top neighbourhoods with advanced property search and new development showcases.",
    duration: "5 months",
    role: "Full-Stack Developer",
    team: "Solo developer",
    metrics: [
      { icon: Database, value: "500+", label: "Property Listings" },
      { icon: Globe, value: "30+", label: "Locations Covered" },
      { icon: Users, value: "5K+", label: "Monthly Visitors" },
      { icon: CreditCard, value: "SEO", label: "Optimized" },
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "React Query"],
      backend: ["Node.js", "Express.js", "REST API"],
      database: ["PostgreSQL", "Database Optimization"],
      infrastructure: ["Nginx", "Ubuntu Server", "PM2"],
      integrations: ["Property Search", "Image CDN", "SEO Optimization"],
    },
    challenges: [
      {
        title: "Advanced Property Search & Filtering",
        description: "Building a performant search system with multiple filter criteria including location, price range, property type, bedrooms, and size across 30+ neighbourhoods.",
      },
      {
        title: "New Developments Showcase",
        description: "Creating a dynamic off-plan and new-build property section with completion timelines, flexible payment plans, and developer information.",
      },
      {
        title: "Image-Heavy Performance",
        description: "Optimizing page load times with hundreds of high-resolution property images while maintaining a smooth browsing experience.",
      },
    ],
    solutions: [
      {
        title: "Faceted Search with Indexing",
        description: "Implemented compound database indexes, location-based filtering, and cached frequently searched combinations for instant property results.",
      },
      {
        title: "Dynamic Development Listings",
        description: "Built a CMS-driven new developments section with completion status tracking, price range displays, and developer profile integration.",
      },
      {
        title: "CDN-Powered Image Pipeline",
        description: "Used image CDN with responsive formats, lazy loading, and progressive enhancement to deliver fast-loading property galleries.",
      },
    ],
    outcomes: [
      { metric: "Listings", value: "500+", description: "Properties listed across Nairobi" },
      { metric: "Locations", value: "30+", description: "Premium neighbourhoods covered" },
      { metric: "Load Time", value: "<2s", description: "Average page load time" },
      { metric: "SEO", value: "Top 10", description: "Google rankings for key terms" },
    ],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudies[slug] : null;

  if (!study) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <Link to="/#projects">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${study.title} Case Study | ${study.subtitle}`}
        description={study.overview.slice(0, 155)}
        image={study.heroImage || "/og-image.png"}
        url={`https://samuelmuthui.top/case-study/${study.slug}`}
        type="article"
        tags={[...study.techStack.frontend, ...study.techStack.backend].slice(0, 6)}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${study.title} Case Study`,
            description: study.overview,
            about: study.subtitle,
            author: {
              "@type": "Person",
              name: "Samuel Mwaniki Muthui",
              url: "https://samuelmuthui.top"
            },
            keywords: [...study.techStack.frontend, ...study.techStack.backend].join(", "),
            url: `https://samuelmuthui.top/case-study/${study.slug}`
          })
        }}
      />
      <ScrollProgress />
      <Navbar />

      <div className="pt-24 pb-0">
        <div className="max-w-5xl mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: "Projects", href: "/#projects" },
              { label: study.title },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary) / 0.3) 1px, transparent 0)',
          backgroundSize: '60px 60px'
        }} />
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${study.gradient}`} />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/#projects">
              <Button variant="ghost" className="mb-8 hover:bg-primary/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Button>
            </Link>
            
            <Badge className={`bg-gradient-to-r ${study.gradient} text-white border-0 mb-4`}>
              Case Study
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-4">{study.title}</h1>
            <p className="text-2xl text-muted-foreground mb-8">{study.subtitle}</p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {study.duration}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Target className="w-4 h-4" />
                {study.role}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                {study.team}
              </div>
            </div>
            
            <Button asChild className="glow">
              <a href={`https://${study.url}`} target="_blank" rel="noopener noreferrer">
                <Globe className="w-4 h-4 mr-2" />
                Visit Live Site
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-4 mb-16">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative rounded-3xl overflow-hidden glass glow">
            <img 
              src={study.heroImage} 
              alt={study.title}
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${study.gradient} opacity-20`} />
          </div>
        </motion.div>
      </section>

      {/* Metrics */}
      <section className="px-4 mb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {study.metrics.map((metric, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="glass text-center p-6 hover:glow transition-all">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                    <metric.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-gradient">{metric.value}</p>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="px-4 mb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Project Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {study.overview}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-4 mb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10">
                <Code className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Tech Stack</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(study.techStack).map(([category, techs], index) => (
                <Card key={category} className="glass p-6">
                  <h3 className="font-bold capitalize mb-4 flex items-center gap-2">
                    {category === 'frontend' && <Layers className="w-4 h-4 text-primary" />}
                    {category === 'backend' && <Server className="w-4 h-4 text-accent" />}
                    {category === 'database' && <Database className="w-4 h-4 text-primary" />}
                    {category === 'infrastructure' && <Globe className="w-4 h-4 text-accent" />}
                    {category === 'integrations' && <CreditCard className="w-4 h-4 text-primary" />}
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="bg-secondary/50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="px-4 mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Challenges */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-lg bg-destructive/10">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <h2 className="text-3xl font-bold">Challenges</h2>
              </div>
              
              <div className="space-y-4">
                {study.challenges.map((challenge, index) => (
                  <Card key={index} className="glass p-6">
                    <h3 className="font-bold mb-2">{challenge.title}</h3>
                    <p className="text-sm text-muted-foreground">{challenge.description}</p>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Solutions */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Lightbulb className="w-5 h-5 text-accent" />
                </div>
                <h2 className="text-3xl font-bold">Solutions</h2>
              </div>
              
              <div className="space-y-4">
                {study.solutions.map((solution, index) => (
                  <Card key={index} className="glass p-6 border-accent/20">
                    <h3 className="font-bold mb-2">{solution.title}</h3>
                    <p className="text-sm text-muted-foreground">{solution.description}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="px-4 mb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Outcomes & Results</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {study.outcomes.map((outcome, index) => (
                <Card key={index} className="glass p-6 hover:glow transition-all">
                  <p className="text-sm text-muted-foreground mb-1">{outcome.metric}</p>
                  <p className="text-4xl font-bold text-gradient mb-2">{outcome.value}</p>
                  <p className="text-sm text-muted-foreground">{outcome.description}</p>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      {study.testimonial && (
        <section className="px-4 mb-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="glass-strong p-8 md:p-12 glow">
                <p className="text-xl md:text-2xl italic text-muted-foreground mb-8 leading-relaxed">
                  "{study.testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-xl font-bold text-white">
                      {study.testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">{study.testimonial.author}</p>
                    <p className="text-muted-foreground">{study.testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-4 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold mb-4">Interested in Working Together?</h2>
            <p className="text-muted-foreground mb-8">
              Let's discuss how I can help bring your project to life.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/#contact">
                <Button size="lg" className="glow">
                  Start a Project
                </Button>
              </Link>
              <Link to="/#projects">
                <Button size="lg" variant="outline">
                  View More Projects
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudy;
