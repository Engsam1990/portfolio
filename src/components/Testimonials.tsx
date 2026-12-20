import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Star, Sparkles, Play, Pause, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image?: string;
}

interface VerifiedProject {
  title: string;
  subtitle: string | null;
  url: string;
  tech_stack: string[] | null;
}

const normalizeUrl = (url: string) => (url.startsWith("http") ? url : `https://${url}`);

const TestimonialCard = ({ testimonial, isActive }: { testimonial: Testimonial; isActive: boolean }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.9 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <Card className={`glass h-full transition-all duration-500 ${isActive ? 'border-primary/30 glow' : ''}`}>
        <CardContent className="p-8">
          <div className="mb-6">
            <Quote className="w-10 h-10 text-primary/30" />
          </div>

          <div className="flex gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
            "{testimonial.content}"
          </p>

          <div className="flex items-center gap-4">
            {testimonial.image ? (
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-xl font-bold text-white">
                  {testimonial.name.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <p className="font-semibold text-lg">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">
                {testimonial.role}, {testimonial.company}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

/**
 * Shown while no verified testimonials exist in the database. Instead of
 * fabricated quotes or stock photos, it presents live client sites that
 * visitors can check themselves. Once real client reviews are added via the
 * admin panel, the carousel below takes over automatically.
 */
const VerifiedWork = () => {
  const { data: projects } = useQuery({
    queryKey: ["verified-work-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("title, subtitle, url, tech_stack")
        .order("display_order", { ascending: true });

      if (error) throw error;
      return (data ?? []).filter((p) => !!p.url) as VerifiedProject[];
    },
  });

  return (
    <div>
      <motion.div
        className="glass-strong rounded-2xl p-8 md:p-10 mb-12 max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-4">
          <ShieldCheck className="w-4 h-4 text-accent" />
          Verified, not invented
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I don't publish testimonials I can't verify — no stock photos, no made-up quotes.
          Everything below is live client work you can visit and check yourself. Written
          reviews will appear here once past clients approve them in writing.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(projects ?? []).map((project, index) => (
          <motion.div
            key={project.url}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="glass h-full transition-all duration-500 hover:-translate-y-1 hover:border-primary/30">
              <CardContent className="p-6 flex flex-col h-full">
                <h3 className="font-bold text-lg mb-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.subtitle}</p>
                {project.tech_stack && project.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-xs px-2 py-1 rounded-md bg-secondary/60 text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-auto">
                  <Button variant="outline" className="w-full group" asChild>
                    <a href={normalizeUrl(project.url)} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visit live site
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const TestimonialCarousel = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const total = testimonials.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-scroll effect
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, nextSlide]);

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <div className="mb-16">
      <div className="relative">
        {/* Carousel Container */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-3xl mx-auto"
            >
              <TestimonialCard
                testimonial={testimonials[currentIndex % total]}
                isActive={true}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full glass pointer-events-auto hover:bg-primary/10"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full glass pointer-events-auto hover:bg-primary/10"
            onClick={nextSlide}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Dots & Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-primary'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleAutoPlay}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          {isAutoPlaying ? (
            <>
              <Pause className="w-3 h-3 mr-1" /> Pause
            </>
          ) : (
            <>
              <Play className="w-3 h-3 mr-1" /> Play
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const { data } = useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("name, role, company, content, rating, image_url")
        .order("display_order", { ascending: true });

      if (error) throw error;

      return (data ?? []).map((row) => ({
        name: row.name,
        role: row.role,
        company: row.company,
        content: row.content,
        rating: row.rating ?? 5,
        image: row.image_url ?? undefined,
      })) as Testimonial[];
    },
  });

  const testimonials = data ?? [];
  const hasVerifiedTestimonials = testimonials.length > 0;

  return (
    <section id="testimonials" className="py-16 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            {hasVerifiedTestimonials ? "Client Testimonials" : "Verified Work"}
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            {hasVerifiedTestimonials ? (
              <>What People <span className="text-gradient">Say</span></>
            ) : (
              <>Real Work You Can <span className="text-gradient">Verify</span></>
            )}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {hasVerifiedTestimonials
              ? "Feedback from clients and colleagues I've had the pleasure of working with."
              : "Live, linkable proof instead of promises — visit any site and judge the work for yourself."}
          </p>
        </motion.div>

        {hasVerifiedTestimonials ? (
          <TestimonialCarousel testimonials={testimonials} />
        ) : (
          <VerifiedWork />
        )}
      </div>
    </section>
  );
};

export default Testimonials;
