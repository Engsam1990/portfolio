import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  User, 
  GraduationCap, 
  Heart, 
  Coffee, 
  Code2, 
  Globe, 
  BookOpen,
  Mountain,
  Download,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

const personalInfo = {
  name: "Samuel Mwaniki Muthui",
  title: "Full-Stack Web Developer",
  bio: `I'm a passionate full-stack developer based in Nairobi, Kenya, with over 7 years of experience building scalable web applications. I specialize in creating robust, user-friendly platforms that solve real-world problems.

My journey in tech started with curiosity about how websites work, which led me to dive deep into web development. Today, I've delivered 15+ projects across four companies, from law firms and property platforms to e-commerce.

When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or enjoying a good cup of Kenyan coffee while reading about the latest in tech.`,
  highlights: [
    { icon: GraduationCap, label: "Diploma in IT" },
    { icon: Code2, label: "7+ Years Experience" },
    { icon: Globe, label: "Remote-First Developer" },
    { icon: Coffee, label: "Fueled by Coffee" },
  ],
  interests: [
    "Open Source Contribution",
    "Tech Writing",
    "Hiking & Nature",
    "Photography",
    "Reading Sci-Fi",
    "Learning Languages",
  ],
  values: [
    {
      title: "Clean Code",
      description: "Writing maintainable, well-documented code that future developers will thank me for.",
      icon: Code2,
    },
    {
      title: "User-Centric",
      description: "Every feature I build starts with understanding the end user's needs and pain points.",
      icon: Heart,
    },
    {
      title: "Continuous Learning",
      description: "Technology evolves fast, and I'm committed to staying current with best practices.",
      icon: BookOpen,
    },
    {
      title: "Problem Solving",
      description: "I love tackling complex challenges and finding elegant solutions.",
      icon: Mountain,
    },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <section id="about" className="py-16 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground) / 0.1) 1px, transparent 0)',
        backgroundSize: '50px 50px'
      }} />
      <div className="absolute top-1/4 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-20 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <User className="w-4 h-4 text-primary" />
            Get to Know Me
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            More than just code – the person behind the keyboard
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="glass-strong overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Hey there! 👋</h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {personalInfo.bio.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Quick highlights */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {personalInfo.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="p-2 rounded-lg bg-primary/10">
                        <highlight.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{highlight.label}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-border/50">
                  <a href="/Samuel_Mwaniki_Muthui_CV.pdf" download>
                    <Button className="glow hover:scale-105 transition-all">
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </Button>
                  </a>
                  <a href="#contact">
                    <Button variant="outline" className="hover:border-primary/50 group">
                      Get in Touch
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card className="glass">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold mb-4">Beyond Coding</h4>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.interests.map((interest, index) => (
                    <motion.span
                      key={index}
                      className="px-4 py-2 rounded-full text-sm bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-default"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Values Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold mb-6">What Drives Me</h3>
            {personalInfo.values.map((value, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="glass hover:border-primary/50 transition-all duration-300 group">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      index % 2 === 0 
                        ? 'bg-primary/10 border-primary/20' 
                        : 'bg-accent/10 border-accent/20'
                    } border group-hover:scale-110 transition-transform`}>
                      <value.icon className={`w-6 h-6 ${
                        index % 2 === 0 ? 'text-primary' : 'text-accent'
                      }`} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">{value.title}</h4>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Fun fact card */}
            <motion.div variants={itemVariants}>
              <Card className="glass-strong glow-accent overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Coffee className="w-5 h-5 text-accent" />
                    <span className="font-bold">Fun Fact</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    I've consumed approximately 2,000+ cups of coffee while building the platforms 
                    I've worked on. My preferred fuel for coding sessions? A perfectly brewed 
                    Kenyan AA single-origin! ☕
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
