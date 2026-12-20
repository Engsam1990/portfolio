import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Send, Phone, Clock, ArrowRight, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useRateLimit } from "@/hooks/useRateLimit";
import { validateContactForm, contactFormSchema } from "@/lib/validation";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "" // honeypot field - real users never fill this in
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  // Rate limiting: 3 submissions per 15 minutes
  const { 
    checkLimit, 
    recordAttempt, 
    isBlocked, 
    remainingTime,
    getRemainingAttempts 
  } = useRateLimit({
    maxAttempts: 3,
    windowMs: 15 * 60 * 1000, // 15 minutes
    storageKey: 'contact_form_rate_limit'
  });

  // Update remaining time display
  useEffect(() => {
    if (isBlocked && remainingTime > 0) {
      const interval = setInterval(() => {
        checkLimit();
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isBlocked, remainingTime, checkLimit]);

  const validateField = (field: keyof typeof formData, value: string) => {
    try {
      const fieldSchema = contactFormSchema.shape[field];
      fieldSchema.parse(value);
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    } catch (error: any) {
      if (error.errors?.[0]?.message) {
        setValidationErrors(prev => ({
          ...prev,
          [field]: error.errors[0].message
        }));
      }
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleBlur = (field: keyof typeof formData) => {
    if (formData[field]) {
      validateField(field, formData[field]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check: if this hidden field is filled, it's almost certainly a bot.
    // Pretend success without actually sending anything, so the bot doesn't adapt.
    if (formData.website) {
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      return;
    }
    
    // Check rate limit
    if (!checkLimit()) {
      toast({
        title: "Too many submissions",
        description: `Please wait ${Math.ceil(remainingTime / 60)} minutes before trying again.`,
        variant: "destructive",
      });
      return;
    }

    // Validate all fields
    const result = validateContactForm(formData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      setValidationErrors(errors);
      toast({
        title: "Please fix the errors",
        description: "Some fields have invalid values.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: result.data,
      });

      if (error) throw error;

      // Record successful submission for rate limiting
      recordAttempt();

      toast({
        title: "Message sent successfully! 🎉",
        description: "Check your email for a confirmation. I'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      setValidationErrors({});
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const remainingAttempts = getRemainingAttempts();

  return (
    <section id="contact" className="py-16 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 via-background to-background" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            Let's Connect
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's Build Something Great</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm always excited to take on new challenges and help businesses grow with 
                custom web solutions. Whether you need a full-stack application, want to 
                scale an existing platform, or integrate payment systems, I'm here to help.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: "info@samuelmuthui.top", href: "mailto:info@samuelmuthui.top" },
                { icon: Phone, label: "WhatsApp", value: "+254 704 617 912", href: "https://wa.me/254704617912" },
                { icon: MapPin, label: "Location", value: "Nairobi, Kenya", href: null },
                { icon: Clock, label: "Timezone", value: "EAT (UTC+3)", href: null },
              ].map((item, index) => (
                <Card key={index} className="glass hover:border-primary/30 transition-all group">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-medium hover:text-primary transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium">{item.value}</p>
                      )}
                    </div>
                    {item.href && (
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Availability badge */}
            <div className="glass rounded-2xl p-6 glow-accent">
              <div className="flex items-center gap-3 mb-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                </span>
                <span className="font-semibold">Currently Available</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Open for full-time positions and contract work. Response time: within 24 hours.
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="glass-strong">
              <CardContent className="p-8 md:p-10">
                {isBlocked && (
                  <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Too many submissions. Please wait {Math.ceil(remainingTime / 60)} minutes before trying again.
                    </AlertDescription>
                  </Alert>
                )}

                {remainingAttempts < 3 && !isBlocked && (
                  <Alert className="mb-6">
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      {remainingAttempts} submission{remainingAttempts !== 1 ? 's' : ''} remaining in this window.
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot field: hidden from real users via CSS, but bots that
                      auto-fill every input will populate it and get silently rejected. */}
                  <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Your Name <span className="text-primary">*</span>
                      </label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        required
                        maxLength={100}
                        disabled={isBlocked}
                        className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                          validationErrors.name ? 'border-destructive' : ''
                        }`}
                      />
                      {validationErrors.name && (
                        <p className="text-xs text-destructive">{validationErrors.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address <span className="text-primary">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        required
                        maxLength={255}
                        disabled={isBlocked}
                        className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                          validationErrors.email ? 'border-destructive' : ''
                        }`}
                      />
                      {validationErrors.email && (
                        <p className="text-xs text-destructive">{validationErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      Subject <span className="text-primary">*</span>
                    </label>
                    <Input
                      id="subject"
                      placeholder="Project inquiry / Job opportunity / Collaboration"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      required
                      maxLength={200}
                      disabled={isBlocked}
                      className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                        validationErrors.subject ? 'border-destructive' : ''
                      }`}
                    />
                    {validationErrors.subject && (
                      <p className="text-xs text-destructive">{validationErrors.subject}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Your Message <span className="text-primary">*</span>
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project, timeline, and how I can help..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      required
                      maxLength={2000}
                      disabled={isBlocked}
                      className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors resize-none ${
                        validationErrors.message ? 'border-destructive' : ''
                      }`}
                    />
                    <div className="flex justify-between">
                      {validationErrors.message && (
                        <p className="text-xs text-destructive">{validationErrors.message}</p>
                      )}
                      <p className="text-xs text-muted-foreground ml-auto">
                        {formData.message.length}/2000
                      </p>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full glow hover:scale-[1.02] transition-all duration-300"
                    disabled={isSubmitting || isBlocked || Object.keys(validationErrors).length > 0}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting, you agree to be contacted regarding your inquiry. 
                    You'll receive a confirmation email.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
