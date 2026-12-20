import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";

const faqs = [
  { q: "What services do you offer?", a: "Full-stack web development, React/Node.js/PHP applications, API integration, database design, DevOps, and web hosting." },
  { q: "Where are you based?", a: "Nairobi, Kenya (EAT/UTC+3). I work with clients worldwide." },
  { q: "How do you handle project pricing?", a: "Project-based or hourly depending on scope. I provide clear estimates after requirements discussion." },
  { q: "What is your typical turnaround time?", a: "Most projects are 2–8 weeks depending on complexity." },
  { q: "Do you provide ongoing support?", a: "Yes. Maintenance and support plans are available after launch." },
  { q: "Can you work with existing systems?", a: "Yes, I can integrate with and improve existing web applications." },
  { q: "Do you sign NDAs?", a: "Yes, I’m happy to sign NDAs and respect client confidentiality." },
  { q: "What payment methods do you accept?", a: "Bank transfer, M-Pesa, PayPal, and crypto." },
];

const FAQ = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>FAQ | Samuel Mwaniki Muthui</title>
      <meta name="description" content="Frequently asked questions about Samuel Muthui’s web development services, pricing, turnaround, and support." />
      <link rel="canonical" href="https://samuelmuthui.top/faq" />
      <link rel="alternate" href="https://samuelmuthui.top/en/faq" hrefLang="en" />
      <link rel="alternate" href="https://samuelmuthui.top/faq" hrefLang="x-default" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map((item) => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": { "@type": "Answer", "text": item.a },
          })),
        })}
      </script>
    </Helmet>
    <Navbar />
    <div className="pt-24 pb-0">
      <div className="max-w-3xl mx-auto px-4">
        <Breadcrumbs items={[{ label: "FAQ" }]} />
      </div>
    </div>
    <main className="pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link to="/">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <HelpCircle className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
          </div>
          <div className="space-y-4">
            {faqs.map((item, index) => (
              <div key={index} className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-muted-foreground text-sm">{item.a}</p>
              </div>
            ))}
          </div>
          <section className="pt-12">
            <h2 className="text-xl font-bold mb-4">Still have questions?</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link to="/services">
                <Card className="glass p-4 hover:border-primary/30 transition-all">
                  <CardContent className="p-0">
                    <p className="font-semibold text-sm">Web Development Services</p>
                    <p className="text-xs text-muted-foreground">React, Node.js, PHP, and more</p>
                  </CardContent>
                </Card>
              </Link>
              <Link to="/contact">
                <Card className="glass p-4 hover:border-primary/30 transition-all">
                  <CardContent className="p-0">
                    <p className="font-semibold text-sm">Contact Me</p>
                    <p className="text-xs text-muted-foreground">Email, WhatsApp, or booking form</p>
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

export default FAQ;
