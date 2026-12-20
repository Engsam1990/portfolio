import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, User, Download } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Samuel Mwaniki Muthui | Full-Stack Web Developer</title>
        <meta name="description" content="Learn about Samuel Mwaniki Muthui, a full-stack web developer based in Nairobi with 7+ years of experience building React, Node.js, and PHP web apps." />
        <link rel="canonical" href="https://samuelmuthui.top/about" />
        <link rel="alternate" href="https://samuelmuthui.top/en/about" hrefLang="en" />
        <link rel="alternate" href="https://samuelmuthui.top/about" hrefLang="x-default" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About Samuel Mwaniki Muthui",
            "description": "About page for Samuel Mwaniki Muthui, a full-stack web developer based in Nairobi, Kenya.",
            "url": "https://samuelmuthui.top/about",
            "mainEntity": {
              "@type": "Person",
              "name": "Samuel Mwaniki Muthui",
              "jobTitle": "Full-Stack Web Developer",
              "address": { "@type": "PostalAddress", "addressLocality": "Nairobi", "addressCountry": "KE" },
              "sameAs": [
                "https://github.com/Engsam1990",
                "https://www.linkedin.com/in/samkeguru",
                "mailto:info@samuelmuthui.top"
              ]
            }
          })}
        </script>
      </Helmet>
      <Navbar />
      <div className="pt-24 pb-0">
        <div className="max-w-4xl mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: "About" },
            ]}
          />
        </div>
      </div>
      <main className="pt-4 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl font-bold">About Samuel Mwaniki Muthui</h1>
            </div>
            <Card className="glass-strong mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Samuel Mwaniki Muthui</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Full-stack web developer based in Nairobi, Kenya, with 7+ years of experience building scalable web applications.
                  Specializing in React, Node.js, PHP, and cloud architecture. 15+ projects delivered across 4 companies, with live sites you can verify.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="/Samuel_Mwaniki_Muthui_CV.pdf" download>
                    <Button className="glow">
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </Button>
                  </a>
                  <Link to="/contact">
                    <Button variant="outline">Contact Me</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
            <Card className="glass">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Background</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I started my journey in tech with curiosity about how websites work, which led me to dive deep into web development.
                  Today I focus on building robust, user-friendly platforms that solve real-world problems for clients worldwide.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When I'm not coding, I contribute to open-source projects, write about web development, and enjoy exploring new technologies.
                  I'm fueled by Kenyan coffee and a passion for clean, maintainable code.
                </p>
              </CardContent>
            </Card>

            <section className="pt-8">
              <h3 className="text-xl font-bold mb-4">Explore More</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <Link to="/services">
                  <Card className="glass p-4 hover:border-primary/30 transition-all">
                    <CardContent className="p-0">
                      <p className="font-semibold text-sm">Web Development Services</p>
                      <p className="text-xs text-muted-foreground">React, Node.js, PHP, and more</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link to="/blog">
                  <Card className="glass p-4 hover:border-primary/30 transition-all">
                    <CardContent className="p-0">
                      <p className="font-semibold text-sm">Technical Blog</p>
                      <p className="text-xs text-muted-foreground">Practical guides and tutorials</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link to="/contact">
                  <Card className="glass p-4 hover:border-primary/30 transition-all">
                    <CardContent className="p-0">
                      <p className="font-semibold text-sm">Get In Touch</p>
                      <p className="text-xs text-muted-foreground">Start a project or collaboration</p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </section>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
