import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Cloud, CreditCard, Server, Shield, Zap } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "Building responsive, performant user interfaces",
    skills: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5/CSS3", level: 95 },
    ],
    color: "primary"
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Scalable server-side architecture",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "PHP", level: 85 },
      { name: "REST APIs", level: 95 },
      { name: "JWT Auth", level: 90 },
    ],
    color: "accent"
  },
  {
    icon: Database,
    title: "Database & Storage",
    description: "Optimized data management solutions",
    skills: [
      { name: "MySQL", level: 95 },
      { name: "Schema Design", level: 90 },
      { name: "Query Optimization", level: 85 },
      { name: "Data Modeling", level: 85 },
    ],
    color: "primary"
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Infrastructure and deployment automation",
    skills: [
      { name: "AWS", level: 80 },
      { name: "Docker", level: 75 },
      { name: "Nginx", level: 85 },
      { name: "Linux", level: 90 },
    ],
    color: "accent"
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "Secure transaction processing",
    skills: [
      { name: "PayPal API", level: 95 },
      { name: "M-Pesa STK", level: 95 },
      { name: "Webhooks", level: 90 },
      { name: "Transaction Logs", level: 90 },
    ],
    color: "primary"
  },
  {
    icon: Shield,
    title: "Security & Performance",
    description: "Protecting and optimizing applications",
    skills: [
      { name: "SSL/TLS", level: 90 },
      { name: "CORS/CSRF", level: 85 },
      { name: "Caching", level: 85 },
      { name: "SEO", level: 80 },
    ],
    color: "accent"
  }
];

// Data for animated radial chart
const overallSkills = [
  { name: "Frontend", value: 94, color: "hsl(262, 83%, 58%)" },
  { name: "Backend", value: 90, color: "hsl(173, 80%, 40%)" },
  { name: "Database", value: 89, color: "hsl(262, 83%, 68%)" },
  { name: "DevOps", value: 82, color: "hsl(173, 80%, 50%)" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

// Animated circular progress component
const CircularProgress = ({ value, label, color, delay = 0 }: { value: number; label: string; color: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <motion.div 
      ref={ref}
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="hsl(var(--secondary))"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : {}}
            transition={{ duration: 1.5, delay: delay + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span 
            className="text-2xl font-bold"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: delay + 0.5 }}
          >
            {value}%
          </motion.span>
        </div>
      </div>
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
    </motion.div>
  );
};

// Animated progress bar component
const AnimatedProgressBar = ({ 
  skill, 
  isPrimary, 
  delay 
}: { 
  skill: { name: string; level: number }; 
  isPrimary: boolean; 
  delay: number 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{skill.name}</span>
        <motion.span 
          className="text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: delay + 0.5 }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden relative">
        <motion.div 
          className={`h-full rounded-full relative ${
            isPrimary 
              ? 'bg-gradient-to-r from-primary to-purple-400' 
              : 'bg-gradient-to-r from-accent to-teal-400'
          }`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            animate={isInView ? { x: "200%" } : {}}
            transition={{ duration: 1.5, delay: delay + 0.5, ease: "linear" }}
          />
        </motion.div>
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground) / 0.1) 1px, transparent 0)',
        backgroundSize: '50px 50px'
      }} />
      <div className="absolute top-1/2 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Zap className="w-4 h-4 text-primary" />
            What I Do Best
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Core <span className="text-gradient">Skills</span> & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            End-to-end delivery from backend architecture to polished UI to production deployment
          </p>
        </motion.div>

        {/* Animated Circular Progress Overview */}
        <motion.div 
          className="glass rounded-3xl p-8 md:p-12 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold text-center mb-8">Proficiency Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {overallSkills.map((skill, index) => (
              <CircularProgress
                key={skill.name}
                value={skill.value}
                label={skill.name}
                color={skill.color}
                delay={index * 0.15}
              />
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card 
                className="group glass hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:glow h-full"
              >
                <CardContent className="p-8">
                  <div className={`inline-flex p-4 rounded-2xl ${
                    category.color === 'primary' 
                      ? 'bg-primary/10 border-primary/20' 
                      : 'bg-accent/10 border-accent/20'
                  } border mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className={`w-7 h-7 ${
                      category.color === 'primary' ? 'text-primary' : 'text-accent'
                    }`} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{category.description}</p>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <AnimatedProgressBar
                        key={skillIndex}
                        skill={skill}
                        isPrimary={category.color === 'primary'}
                        delay={skillIndex * 0.1}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional tech stack strip */}
        <motion.div 
          className="mt-16 glass rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-center text-sm text-muted-foreground mb-6 uppercase tracking-wider">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Git", "GitHub Actions", "Vercel", "GCP", "Postman", "Figma", "WordPress", "cPanel", "Redis", "Socket.io", "React Native", "Kubernetes"].map((tech, index) => (
              <motion.span 
                key={index}
                className="px-4 py-2 rounded-full text-sm font-medium bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-default"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
