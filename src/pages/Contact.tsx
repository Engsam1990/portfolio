import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Clock, Send, ArrowLeft, AlertCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { validateContactForm, contactFormSchema } from "@/lib/validation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Link } from "react-router-dom";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isBlocked, setIsBlocked] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [remainingAttempts, setRemainingAttempts] = useState(3);

  const RATE_LIMIT_KEY = "contact_rate_limit";
  const RATE_WINDOW_MS = 15 * 60 * 1000;
  const MAX_ATTEMPTS = 3;

  const readRateLimit = (): { attempts: number; windowStart: number } => {
    try {
      const raw = localStorage.getItem(RATE_LIMIT_KEY);
      if (!raw) return { attempts: 0, windowStart: Date.now() };
      const parsed = JSON.parse(raw) as { attempts?: number; windowStart?: number };
      return {
        attempts: Number(parsed.attempts ?? 0),
        windowStart: Number(parsed.windowStart ?? Date.now()),
      };
    } catch {
      return { attempts: 0, windowStart: Date.now() };
    }
  };

  const checkRateLimit = async () => {
    const { attempts, windowStart } = readRateLimit();
    const elapsed = Date.now() - windowStart;
    if (elapsed >= RATE_WINDOW_MS) {
      localStorage.removeItem(RATE_LIMIT_KEY);
      setRemainingAttempts(MAX_ATTEMPTS);
      setIsBlocked(false);
      return true;
    }
    if (attempts >= MAX_ATTEMPTS) {
      setIsBlocked(true);
      setRemainingTime(RATE_WINDOW_MS - elapsed);
      return false;
    }
    return true;
  };

  const recordAttempt = async () => {
    const { attempts, windowStart } = readRateLimit();
    const fresh = Date.now() - windowStart >= RATE_WINDOW_MS;
    const next = {
      attempts: fresh ? 1 : attempts + 1,
      windowStart: fresh ? Date.now() : windowStart,
    };
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(next));
    setRemainingAttempts(Math.max(0, MAX_ATTEMPTS - next.attempts));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website) { setFormData({ name: "", email: "", subject: "", message: "", website: "" }); return; }
    const allowed = await checkRateLimit();
    if (!allowed) {
      toast({ title: "Too many submissions", description: `Please wait ${Math.ceil(remainingTime / 60000)} minutes.`, variant: "destructive" });
      return;
    }
    const result = validateContactForm(formData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err: any) => { if (err.path[0]) errors[err.path[0] as string] = err.message; });
      setValidationErrors(errors);
      toast({ title: "Please fix the errors", description: "Some fields have invalid values.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", { body: result.data });
      if (error) throw error;
      await recordAttempt();
      toast({ title: "Message sent successfully!", description: "I'll get back to you within 24 hours." });
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      setValidationErrors({});
    } catch (error: any) {
      toast({ title: "Failed to send message", description: error.message || "Please try again or email me directly.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoItems = [
    { icon: Mail, label: "Email", value: "info@samuelmuthui.top", href: "mailto:info@samuelmuthui.top" },
    { icon: Phone, label: "WhatsApp", value: "+254 704 617 912", href: "https://wa.me/254704617912" },
    { icon: MapPin, label: "Location", value: "Nairobi, Kenya", href: null },
    { icon: Clock, label: "Timezone", value: "EAT (UTC+3)", href: null },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Samuel Mwaniki Muthui | Full-Stack Web Developer</title>
        <meta name="description" content="Get in touch with Samuel Mwaniki Muthui for web development projects, consulting, or collaboration opportunities." />
        <link rel="canonical" href="https://samuelmuthui.top/contact" />
        <link rel="alternate" href="https://samuelmuthui.top/en/contact" hrefLang="en" />
        <link rel="alternate" href="https://samuelmuthui.top/contact" hrefLang="x-default" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Samuel Mwaniki Muthui",
            "description": "Contact page for Samuel Mwaniki Muthui, full-stack web developer.",
            "url": "https://samuelmuthui.top/contact",
            "mainEntity": {
              "@type": "Person",
              "name": "Samuel Mwaniki Muthui",
              "email": "mailto:info@samuelmuthui.top",
              "telephone": "+254704617912",
              "address": { "@type": "PostalAddress", "addressLocality": "Nairobi", "addressCountry": "KE" }
            }
          })}
        </script>
      </Helmet>
      <Navbar />
      <div className="pt-24 pb-0">
        <div className="max-w-7xl mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: "Contact" },
            ]}
          />
        </div>
      </div>
      <main className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 via-background to-background" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Samuel Mwaniki Muthui</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Have a project in mind? Let's discuss how we can work together.</p>
          </motion.div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {infoItems.map((item, index) => (
                <Card key={index} className="glass">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-medium hover:text-primary transition-colors">{item.value}</a>
                      ) : (
                        <p className="font-medium">{item.value}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="glass-strong">
              <CardContent className="p-8">
                {isBlocked && (
                  <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>Too many submissions. Please wait {Math.ceil(remainingTime / 60000)} minutes.</AlertDescription>
                  </Alert>
                )}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium">Your Name *</label>
                      <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className={validationErrors.name ? "border-destructive" : ""} />
                      {validationErrors.name && <p className="text-xs text-destructive">{validationErrors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
                      <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className={validationErrors.email ? "border-destructive" : ""} />
                      {validationErrors.email && <p className="text-xs text-destructive">{validationErrors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="text-sm font-medium">Subject *</label>
                    <Input id="subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required className={validationErrors.subject ? "border-destructive" : ""} />
                    {validationErrors.subject && <p className="text-xs text-destructive">{validationErrors.subject}</p>}
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-medium">Your Message *</label>
                    <Textarea id="message" rows={6} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required className={validationErrors.message ? "border-destructive" : ""} />
                    {validationErrors.message && <p className="text-xs text-destructive">{validationErrors.message}</p>}
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : <><Send className="w-4 h-4 mr-2" /> Send Message</>}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <section className="px-4 py-12">
            <div className="max-w-7xl mx-auto">
              <div className="grid sm:grid-cols-2 gap-6">
                <Link to="/about">
                  <Card className="glass p-6 hover:border-primary/30 transition-all">
                    <CardContent className="p-0">
                      <p className="font-semibold text-sm">About Samuel Muthui</p>
                      <p className="text-xs text-muted-foreground">Background, experience, and values</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link to="/faq">
                  <Card className="glass p-6 hover:border-primary/30 transition-all">
                    <CardContent className="p-0">
                      <p className="font-semibold text-sm">Frequently Asked Questions</p>
                      <p className="text-xs text-muted-foreground">Services, pricing, and process</p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
