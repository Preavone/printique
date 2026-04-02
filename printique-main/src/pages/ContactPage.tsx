import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Contact <span className="text-gradient-red">Us</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-12">
              We'd love to hear from you. Get in touch with our team.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Email:{" "}
              <a href="mailto:info@printique.com" className="text-primary">
                info@printique.com
              </a>{" "}
              | Phone:{" "}
              <a href="tel:9712713078" className="text-primary">
                9712713078
              </a>
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              {/* mailto form sends message to prashadgajjar5@gmail.com */}
              <form
                action="mailto:prashadgajjar5@gmail.com"
                method="POST"
                encType="text/plain"
                className="space-y-5"
              >
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Name</Label>
                  <Input
                    placeholder="Your name"
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Email</Label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Message</Label>
                  <Textarea
                    placeholder="Tell us how we can help..."
                    rows={5}
                    className="bg-secondary border-border"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-red text-primary-foreground font-semibold hover:opacity-90"
                  size="lg"
                >
                  Send Message
                </Button>
              </form>

              <div className="space-y-8">
                {[
                  { icon: Mail, label: "Email", value: "info@printique.com" },
                  { icon: Phone, label: "Phone", value: "9712713078" },
                  {
                    icon: MapPin,
                    label: "Address",
                    value: "Mumbai, Maharashtra, India",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{label}</p>
                      <p className="text-muted-foreground">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
