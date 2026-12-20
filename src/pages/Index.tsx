import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <PageTransition>
      <SEO />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Samuel Muthui Portfolio",
            "url": "https://samuelmuthui.top/",
            "description": "Full-stack web developer specializing in React, Node.js, and PHP web apps.",
            "author": {
              "@type": "Person",
              "name": "Samuel Mwaniki Muthui"
            },
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://samuelmuthui.top/blog?search={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Samuel Muthui Portfolio",
            "url": "https://samuelmuthui.top",
            "logo": "https://samuelmuthui.top/og-image.png",
            "sameAs": [
              "https://github.com/Engsam1990",
              "https://www.linkedin.com/in/samkeguru"
            ]
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <ScrollProgress />
        <SmoothScroll />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Index;