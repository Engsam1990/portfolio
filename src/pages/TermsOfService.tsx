import { motion } from "framer-motion";
import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Terms of Service | Samuel Muthui"
        description="Terms governing use of Samuel Muthui's portfolio site, service inquiries, and web development engagements."
        url="https://samuelmuthui.top/terms-of-service"
      />
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl font-bold">Terms of Service</h1>
            </div>

            <p className="text-muted-foreground mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using this website (samuelmuthui.top), you accept and agree to be bound 
                  by these Terms of Service. If you do not agree to these terms, please do not use this website.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">2. Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This website showcases my portfolio and provides information about my web development services. 
                  Specific project terms, deliverables, and pricing will be agreed upon separately for each engagement.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">3. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on this website, including text, graphics, logos, and code samples, 
                  is my property and protected by intellectual property laws. You may not reproduce, 
                  distribute, or use any content without written permission.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">4. Project Engagements</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For development projects:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Detailed requirements and scope will be documented before work begins</li>
                  <li>Payment terms will be agreed upon in writing</li>
                  <li>Timeline estimates are provided in good faith but may vary</li>
                  <li>Client is responsible for providing timely feedback and content</li>
                </ul>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This website is provided "as is" without warranties of any kind. I shall not be liable 
                  for any damages arising from the use of this website or any information contained herein.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">6. External Links</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This website may contain links to external sites. I am not responsible for the content 
                  or privacy practices of those sites.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">7. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  I reserve the right to modify these terms at any time. Changes will be effective 
                  immediately upon posting to this website.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">8. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these terms, please contact me at{" "}
                  <a href="mailto:info@samuelmuthui.top" className="text-primary hover:underline">
                    info@samuelmuthui.top
                  </a>
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;