import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { 
  Code, 
  Server, 
  Smartphone, 
  Globe, 
  CreditCard, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Calendar as CalendarIcon,
  Sparkles,
  Star
} from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Link } from "react-router-dom";
import { KES_PACKAGES, DISCOVERY_CALL } from "@/lib/kes-packages";

const iconMap: Record<string, typeof Code> = {
  Code, Server, Smartphone, Globe, CreditCard, Zap
};

const defaultServices = [
  {
    id: "1",
    title: "Full-Stack Web Development",
    description: "End-to-end web application development using modern technologies like React, Node.js, and MySQL.",
    icon: "Code",
    features: [
      "Custom web application development",
      "Responsive design for all devices",
      "RESTful API development",
      "Database design & optimization",
      "Authentication & authorization",
      "Performance optimization"
    ],
    price_type: "project" as const,
    price_amount: 2500,
    price_currency: "USD",
    popular: true,
    display_order: 1
  },
  {
    id: "2",
    title: "Backend Development",
    description: "Robust server-side solutions with secure APIs, database management, and scalable architecture.",
    icon: "Server",
    features: [
      "Node.js & Express development",
      "Database design (MySQL, PostgreSQL)",
      "API design & documentation",
      "Third-party integrations",
      "Security best practices",
      "Performance monitoring"
    ],
    price_type: "hourly" as const,
    price_amount: 75,
    price_currency: "USD",
    popular: false,
    display_order: 2
  },
  {
    id: "3",
    title: "Payment Integration",
    description: "Seamless payment gateway integration including M-Pesa STK Push, PayPal, and more.",
    icon: "CreditCard",
    features: [
      "M-Pesa STK Push integration",
      "PayPal & Stripe integration",
      "Webhook handling",
      "Transaction logging",
      "Payment reconciliation",
      "Subscription billing"
    ],
    price_type: "fixed" as const,
    price_amount: 800,
    price_currency: "USD",
    popular: true,
    display_order: 3
  },
  {
    id: "4",
    title: "Frontend Development",
    description: "Beautiful, interactive user interfaces built with React and modern CSS frameworks.",
    icon: "Smartphone",
    features: [
      "React & TypeScript development",
      "Tailwind CSS styling",
      "Responsive design",
      "Animation & interactions",
      "State management",
      "Component libraries"
    ],
    price_type: "hourly" as const,
    price_amount: 65,
    price_currency: "USD",
    popular: false,
    display_order: 4
  },
  {
    id: "5",
    title: "SEO & Performance",
    description: "Optimize your web application for search engines and lightning-fast performance.",
    icon: "Zap",
    features: [
      "Technical SEO audit",
      "Performance optimization",
      "Core Web Vitals improvement",
      "Image optimization",
      "Caching strategies",
      "Analytics setup"
    ],
    price_type: "fixed" as const,
    price_amount: 500,
    price_currency: "USD",
    popular: false,
    display_order: 5
  },
  {
    id: "6",
    title: "Consulting & Code Review",
    description: "Expert advice on architecture, technology choices, and code quality improvement.",
    icon: "Globe",
    features: [
      "Architecture review",
      "Code quality assessment",
      "Technology recommendations",
      "Team mentoring",
      "Best practices training",
      "Security audit"
    ],
    price_type: "hourly" as const,
    price_amount: 100,
    price_currency: "USD",
    popular: false,
    display_order: 6
  },
  {
    id: "7",
    title: "Web Design",
    description: "Custom, modern web design and UI/UX for businesses, personal brands, and portfolios that convert visitors into customers.",
    icon: "Globe",
    features: [
      "Custom UI/UX design",
      "Mobile-first responsive layouts",
      "Brand-aligned visual design",
      "Wireframing & prototyping",
      "Landing page design",
      "Figma-to-code handoff"
    ],
    price_type: "project" as const,
    price_amount: 600,
    price_currency: "USD",
    popular: true,
    display_order: 7
  },
  {
    id: "8",
    title: "Web Hosting & Deployment",
    description: "Reliable web hosting setup, domain configuration, server deployment, and ongoing site maintenance so your site stays fast and online.",
    icon: "Server",
    features: [
      "Web hosting setup & configuration",
      "Domain & DNS management",
      "SSL certificate setup",
      "Server deployment (VPS/cPanel/cloud)",
      "Uptime & backup monitoring",
      "Ongoing maintenance & support"
    ],
    price_type: "hourly" as const,
    price_amount: 50,
    price_currency: "USD",
    popular: false,
    display_order: 8
  },
  {
    id: "9",
    title: "PHP Development",
    description: "Custom PHP web application development, from small business sites to PHP-based backend systems and API integrations.",
    icon: "Code",
    features: [
      "Custom PHP web applications",
      "PHP backend & API development",
      "CMS customization",
      "Database integration (MySQL)",
      "Legacy PHP code refactoring",
      "Performance optimization"
    ],
    price_type: "hourly" as const,
    price_amount: 60,
    price_currency: "USD",
    popular: false,
    display_order: 9
  },
  {
    id: "10",
    title: "Cloud & DevOps Services",
    description: "Cloud infrastructure setup and DevOps automation using AWS, Docker, and CI/CD pipelines to keep deployments fast and reliable.",
    icon: "Server",
    features: [
      "AWS infrastructure setup",
      "Docker containerization",
      "CI/CD pipeline configuration",
      "Nginx & Linux server management",
      "Automated deployments",
      "Monitoring & uptime alerts"
    ],
    price_type: "hourly" as const,
    price_amount: 70,
    price_currency: "USD",
    popular: false,
    display_order: 10
  },
  {
    id: "11",
    title: "Database Design & Administration",
    description: "Reliable database architecture, optimization, and ongoing administration for MySQL and PostgreSQL systems.",
    icon: "Server",
    features: [
      "Database schema design",
      "Query & index optimization",
      "MySQL & PostgreSQL administration",
      "Data migration between systems",
      "Backup & recovery strategy",
      "Performance monitoring"
    ],
    price_type: "hourly" as const,
    price_amount: 65,
    price_currency: "USD",
    popular: false,
    display_order: 11
  },
  {
    id: "12",
    title: "API Development & Integration",
    description: "Custom REST API development and third-party API integrations, including payment gateways and external platforms.",
    icon: "Code",
    features: [
      "Custom REST API development",
      "Third-party API integration",
      "Webhook implementation",
      "API documentation",
      "Authentication (JWT/OAuth)",
      "Rate limiting & security"
    ],
    price_type: "hourly" as const,
    price_amount: 70,
    price_currency: "USD",
    popular: true,
    display_order: 12
  },
  {
    id: "13",
    title: "Mobile App Development",
    description: "Cross-platform mobile apps built with React Native, sharing code and design language with your existing web platform.",
    icon: "Smartphone",
    features: [
      "Cross-platform apps (iOS & Android)",
      "React Native development",
      "API & backend integration",
      "Push notifications",
      "App store deployment support",
      "Shared codebase with web app"
    ],
    price_type: "project" as const,
    price_amount: 3000,
    price_currency: "USD",
    popular: false,
    display_order: 13
  }
];

const serviceFaqs = [
  {
    question: "Do you offer web development and web design together?",
    answer: "Yes. I handle both web development and web design end-to-end, so you get a cohesive result from initial design and UI/UX through to full-stack development and deployment."
  },
  {
    question: "Do you build websites with PHP?",
    answer: "Yes, I offer PHP development for custom web applications, PHP-based backends, and CMS customization, alongside full-stack development using Node.js and React."
  },
  {
    question: "Do you provide web hosting services?",
    answer: "Yes, I offer web hosting setup and deployment, including domain and DNS configuration, SSL setup, server deployment on VPS/cPanel/cloud, and ongoing maintenance."
  },
  {
    question: "What does a full-stack developer do?",
    answer: "A full-stack developer works across both the frontend (what users see, like React interfaces) and the backend (servers, databases, and APIs, like Node.js or PHP), delivering a complete web application from start to finish."
  },
  {
    question: "Can you work with clients outside Kenya?",
    answer: "Yes, I work remotely with clients worldwide for web development, web design, and web hosting projects, with flexible scheduling across time zones."
  },
  {
    question: "Do you offer cloud and DevOps services?",
    answer: "Yes, I set up AWS infrastructure, Docker containerization, and CI/CD pipelines to automate deployments and keep applications running reliably."
  },
  {
    question: "Can you design and manage databases?",
    answer: "Yes, I handle database design, query optimization, and ongoing administration for MySQL and PostgreSQL, including migrations and backup strategy."
  },
  {
    question: "Do you build mobile apps as well as websites?",
    answer: "Yes, I build cross-platform mobile apps with React Native that can share code and design with an existing web application, deploying to both iOS and Android."
  },
  {
    question: "Are you a software developer or just a web developer?",
    answer: "I work as a full-stack software developer and programmer: web development, web design, mobile apps, APIs, databases, and cloud infrastructure all fall within what I do."
  },
  {
    question: "How much does a website cost in Kenya?",
    answer: "My fixed-price packages start at KES 35,000 for a starter business website, KES 85,000 for a business website with a blog and SEO setup, and KES 180,000 for e-commerce or a custom web application. Hourly rates in USD are available for international clients."
  },
  {
    question: "Do you offer a free consultation?",
    answer: "Yes. I offer a free 30-minute discovery call where we discuss your project, budget, and timeline with no obligation. You can book it directly from the services page."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const Services = () => {
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState<{ id?: string; title: string } | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    preferred_time: "",
    website: "" // honeypot field - real users never fill this in
  });

  const { data: dbServices } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("display_order");
      if (error) throw error;
      return data;
    }
  });

  const services = dbServices && dbServices.length > 0 ? dbServices : defaultServices;

  const handleBookService = (service: { id?: string; title: string }) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check: if this hidden field is filled, it's almost certainly a bot.
    // Pretend success without actually sending anything, so the bot doesn't adapt.
    if (bookingForm.website) {
      setIsBookingOpen(false);
      setBookingForm({ name: "", email: "", phone: "", company: "", message: "", preferred_time: "", website: "" });
      setBookingDate(undefined);
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("create-booking", {
        body: {
          service_id: selectedService?.id || null,
          name: bookingForm.name,
          email: bookingForm.email,
          phone: bookingForm.phone || null,
          company: bookingForm.company || null,
          message: bookingForm.message || null,
          preferred_date: bookingDate?.toISOString().split("T")[0] || null,
          preferred_time: bookingForm.preferred_time || null
        }
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      toast({
        title: "Booking Request Sent! 🎉",
        description: "I'll get back to you within 24 hours to confirm your booking."
      });

      setIsBookingOpen(false);
      setBookingForm({ name: "", email: "", phone: "", company: "", message: "", preferred_time: "", website: "" });
      setBookingDate(undefined);
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: "Please try again or contact me directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (service: typeof defaultServices[0]) => {
    const priceType = service.price_type as string;
    if (priceType === "custom") return "Custom Quote";
    const amount = service.price_amount?.toLocaleString() || "0";
    const suffix = priceType === "hourly" ? "/hr" : priceType === "project" ? " starting" : "";
    return `$${amount}${suffix}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Web Development & IT Services"
        description="Full-stack web development, design, mobile apps, cloud, database, API, and hosting services by Samuel Muthui for clients worldwide."
        url="https://samuelmuthui.top/services"
        tags={["web development", "web design", "web hosting", "PHP development", "full stack developer", "software developer", "cloud services", "database administration", "API development", "mobile app development", "website packages Kenya", "website design prices Kenya", "affordable web development Kenya"]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: serviceFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer
              }
            }))
          })
        }}
      />
      <ScrollProgress />
      <Navbar />

      <div className="pt-24 pb-0">
        <div className="max-w-5xl mx-auto px-4">
          <Breadcrumbs items={[{ label: "Services" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient-bg opacity-30" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              Professional Services
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Software Development & <span className="text-gradient">IT Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Full-stack web development, web design, mobile apps, cloud & DevOps,
              database administration, API integration, and web hosting services
              tailored to your business needs. From concept to deployment,
              I deliver solutions that scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* KES Packages */}
      <section id="packages" className="py-16 px-4" aria-labelledby="packages-heading">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Star className="w-3 h-3 mr-1" />
              Fixed-Price Packages
            </Badge>
            <h2 id="packages-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Website Packages in <span className="text-gradient">Kenyan Shillings</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transparent, fixed-price packages for Kenyan businesses. You know the
              total before we start — no hourly surprises.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {KES_PACKAGES.map((pkg) => (
              <motion.div key={pkg.id} variants={itemVariants}>
                <Card className={`glass h-full relative overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                  pkg.popular ? "border-primary/50 hover:glow" : "hover:border-primary/30"
                }`}>
                  {pkg.popular && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" fill="currentColor" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="text-xl">{pkg.title}</CardTitle>
                    <p className="text-muted-foreground text-sm mt-2">{pkg.tagline}</p>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div className="pt-4 border-t border-border/50">
                      <p className="text-4xl font-bold text-gradient">{pkg.priceLabel}</p>
                      <p className="text-xs text-muted-foreground mt-1">one-time fixed price</p>
                    </div>

                    <div className="space-y-3">
                      {pkg.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className="w-full group"
                      variant={pkg.popular ? "default" : "outline"}
                      onClick={() => handleBookService(pkg.bookingService)}
                    >
                      Book This Package
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Free discovery call */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 glass-strong rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-xl font-bold mb-2">Not sure yet? Start with a free discovery call</h3>
              <p className="text-muted-foreground text-sm">{DISCOVERY_CALL.description}</p>
            </div>
            <Button
              variant="outline"
              className="shrink-0"
              onClick={() => handleBookService(DISCOVERY_CALL.bookingService)}
            >
              <CalendarIcon className="w-4 h-4 mr-2" />
              Book Free Call
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="services-heading" className="sr-only">Services</h2>
          <p className="text-center text-sm text-muted-foreground mb-10">
            Specialized services billed hourly or per project — the USD rates below are
            for international clients. Kenyan clients: see the fixed-price KES packages above.
          </p>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Code;
              return (
                <motion.div key={service.id || index} variants={itemVariants}>
                  <Card className={`glass h-full relative overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                    service.popular ? "border-primary/50 hover:glow" : "hover:border-primary/30"
                  }`}>
                    {service.popular && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-primary-foreground">
                          <Star className="w-3 h-3 mr-1" fill="currentColor" />
                          Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader>
                      <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 w-fit mb-4">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <p className="text-muted-foreground text-sm mt-2">{service.description}</p>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        {service.features?.slice(0, 4).map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                        {(service.features?.length || 0) > 4 && (
                          <p className="text-xs text-muted-foreground pl-6">
                            +{(service.features?.length || 0) - 4} more features
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-border/50">
                        <div className="flex items-end justify-between mb-4">
                          <div>
                            <p className="text-3xl font-bold text-gradient">
                              {formatPrice(service)}
                            </p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {service.price_type} pricing
                            </p>
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full group"
                          variant={service.popular ? "default" : "outline"}
                          onClick={() => handleBookService(service)}
                        >
                          Book Consultation
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-muted-foreground">
              Common questions about web development, web design, web hosting, and PHP services.
            </p>
          </motion.div>
          <div className="space-y-4">
            {serviceFaqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 text-center glow"
          >
            <h2 className="text-3xl font-bold mb-4">Need Something Custom?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Every project is unique. Let's discuss your specific requirements and 
              create a tailored solution that fits your budget and timeline.
            </p>
            <Button size="lg" className="glow" onClick={() => window.location.href = "/#contact"}>
              <Sparkles className="w-4 h-4 mr-2" />
              Get Custom Quote
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="glass-strong max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl">Book a Consultation</DialogTitle>
            <DialogDescription>
              {selectedService && (
                <span>
                  Interested in <strong className="text-foreground">{selectedService.title}</strong>? 
                  Fill out the form below and I'll get back to you within 24 hours.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmitBooking} className="space-y-4 mt-4">
            {/* Honeypot field: hidden from real users via CSS, but bots that
                auto-fill every input will populate it and get silently rejected. */}
            <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
              <label htmlFor="booking-website">Website</label>
              <Input
                id="booking-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={bookingForm.website}
                onChange={(e) => setBookingForm({ ...bookingForm, website: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name *</label>
                <Input
                  placeholder="John Doe"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={bookingForm.email}
                  onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input
                  placeholder="+254 XXX XXX XXX"
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Company</label>
                <Input
                  placeholder="Your Company"
                  value={bookingForm.company}
                  onChange={(e) => setBookingForm({ ...bookingForm, company: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      {bookingDate ? format(bookingDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={bookingDate}
                      onSelect={setBookingDate}
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred Time</label>
                <Input
                  placeholder="e.g., 10:00 AM EAT"
                  value={bookingForm.preferred_time}
                  onChange={(e) => setBookingForm({ ...bookingForm, preferred_time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Project Details</label>
              <Textarea
                placeholder="Tell me about your project requirements..."
                rows={4}
                value={bookingForm.message}
                onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full glow" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Submit Booking Request"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <section className="px-4 py-20 bg-secondary/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Explore More</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass p-6">
              <CardContent className="p-0">
                <h3 className="font-bold mb-2">About Samuel Muthui</h3>
                <p className="text-sm text-muted-foreground mb-4">Learn more about my background, experience, and approach to web development.</p>
                <Link to="/about" className="text-sm text-primary hover:underline">Read full bio →</Link>
              </CardContent>
            </Card>
            <Card className="glass p-6">
              <CardContent className="p-0">
                <h3 className="font-bold mb-2">Web Development Blog</h3>
                <p className="text-sm text-muted-foreground mb-4">Practical guides on React, Node.js, PHP, SEO, and building production web apps.</p>
                <Link to="/blog" className="text-sm text-primary hover:underline">Read articles →</Link>
              </CardContent>
            </Card>
            <Card className="glass p-6">
              <CardContent className="p-0">
                <h3 className="font-bold mb-2">Contact Me</h3>
                <p className="text-sm text-muted-foreground mb-4">Have a project in mind? Reach out for web development, design, or consulting.</p>
                <Link to="/contact" className="text-sm text-primary hover:underline">Get in touch →</Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
