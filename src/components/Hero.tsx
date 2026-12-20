import { ArrowDown, Github, Linkedin, Mail, MapPin, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.webp";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient-bg" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary) / 0.3) 1px, transparent 0)',
        backgroundSize: '60px 60px'
      }} />

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-6">
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <MapPin className="w-4 h-4" />
                Nairobi, Kenya
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-lg md:text-xl text-muted-foreground mb-2 tracking-wide">Hello, I'm</p>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
                  Samuel
                  <br />
                  <span className="text-gradient">Muthui</span>
                  <span className="sr-only"> — Full-Stack Web Developer</span>
                </h1>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="h-px w-12 bg-gradient-to-r from-primary to-accent" />
                <p className="text-xl md:text-2xl font-medium text-gradient-subtle">
                  Full-Stack Web Developer
                </p>
              </motion.div>
            </div>

            <motion.p 
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              I craft <span className="text-foreground font-medium">production-grade web platforms</span> that scale. 
              I offer <a href="/services" className="text-foreground font-medium underline decoration-primary/40 hover:decoration-primary">web development, web design, mobile apps, and cloud & database services</a>, 
              from React frontends to Node.js and PHP backends, backed by MySQL. 
              15+ projects delivered for clients across Kenya, from law firms and property platforms to e-commerce.
            </motion.p>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {[
                { value: "7+", label: "Years Building", color: "primary" },
                { value: "15+", label: "Projects Delivered", color: "accent" },
                { value: "4", label: "Companies", color: "primary" },
              ].map((stat, index) => (
                <div 
                  key={index} 
                  className="glass rounded-2xl p-4 text-center hover:glow transition-all duration-500 group"
                >
                  <p className={`text-3xl md:text-4xl font-bold text-gradient`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 group-hover:text-foreground transition-colors">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a href="https://samuelmuthui.top/#contact">
                <Button size="lg" className="group glow hover:scale-105 transition-all duration-300">
                  <Sparkles className="w-4 h-4 mr-2 group-hover:animate-pulse" />
                  Let's Work Together
                </Button>
              </a>
              <a href="/Samuel_Mwaniki_Muthui_CV.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="group hover:border-primary/50 transition-all">
                  <Download className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform" />
                  Download CV
                </Button>
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div 
              className="flex items-center gap-4 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <span className="text-sm text-muted-foreground">Find me on</span>
              <div className="flex gap-2">
                {[
                  { icon: Github, href: "https://github.com/Engsam1990", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/samkeguru", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:info@samuelmuthui.top", label: "Email" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass hover:border-primary/50 hover:glow transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Photo */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Multiple glow rings */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-primary via-purple-500 to-accent opacity-30 blur-3xl animate-pulse-glow" />
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-accent to-primary opacity-20 blur-2xl" style={{ animationDelay: '1s' }} />
              
              {/* Main photo container */}
              <div className="relative">
                <div className="w-80 h-80 md:w-[420px] md:h-[420px] rounded-3xl overflow-hidden gradient-border glow">
                  <img 
                    src={profilePhoto} 
                    alt="Samuel Mwaniki Muthui - Full-Stack Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating tech badges */}
                <motion.div 
                  className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-2 animate-float"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <span className="text-sm font-mono font-medium text-primary">React.js</span>
                </motion.div>
                
                <motion.div 
                  className="absolute top-1/4 -right-6 glass rounded-2xl px-4 py-2 animate-float"
                  style={{ animationDelay: '2s' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <span className="text-sm font-mono font-medium text-accent">Node.js</span>
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-1/4 -left-8 glass rounded-2xl px-4 py-2 animate-float"
                  style={{ animationDelay: '4s' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 }}
                >
                  <span className="text-sm font-mono font-medium text-purple-400">MySQL</span>
                </motion.div>
                
                {/* Availability badge */}
                <motion.div 
                  className="absolute -bottom-6 -right-4 glass-strong rounded-2xl px-6 py-4 glow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    <p className="text-sm font-semibold">Available for hire</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Full-time / Contract</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute -bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, y: { repeat: Infinity, duration: 2 } }}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
