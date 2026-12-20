import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Privacy Policy | Samuel Muthui"
        description="How Samuel Muthui collects, uses, and protects personal information submitted through the contact form and portfolio site."
        url="https://samuelmuthui.top/privacy-policy"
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
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl font-bold">Privacy Policy</h1>
            </div>

            <p className="text-muted-foreground mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed">
                  When you use our contact form, we collect the following information:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Your name</li>
                  <li>Email address</li>
                  <li>Subject of inquiry</li>
                  <li>Message content</li>
                </ul>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use the information you provide solely for the purpose of:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Responding to your inquiries</li>
                  <li>Providing requested services</li>
                  <li>Communicating about potential projects</li>
                </ul>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">3. Data Protection</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate security measures to protect your personal information. 
                  Your data is transmitted securely and stored with industry-standard encryption.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">4. Third-Party Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may use third-party services for email delivery and analytics. 
                  These services have their own privacy policies governing the use of your information.
                </p>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">5. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Request access to your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section className="glass rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">6. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For any privacy-related questions or requests, please contact us at{" "}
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

export default PrivacyPolicy;