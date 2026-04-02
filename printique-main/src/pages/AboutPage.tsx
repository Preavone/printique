import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-8">
              About <span className="text-gradient-red">Printique</span>
            </h1>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Printique was born from a simple idea: that every memory
                deserves to be more than just a digital file. We believe your
                most cherished moments should be wearable, displayable, and
                shareable in the real world.
              </p>
              <p>
                Using cutting-edge AI technology, we help you transform your
                photos into stunning designs that come to life on premium
                merchandise — from t-shirts and hoodies to mugs, frames, and
                keychains.
              </p>
              <p>
                Every product is crafted with love, printed with precision using
                the latest print-on-demand technology, and delivered to your
                doorstep with care. Whether it's a birthday gift, an anniversary
                surprise, or a festival celebration, Printique makes it
                personal.
              </p>
              <div className="grid grid-cols-3 gap-6 py-8">
                {[
                  { value: "50K+", label: "Happy Customers" },
                  { value: "100K+", label: "Products Delivered" },
                  { value: "4.9★", label: "Average Rating" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-3xl font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </p>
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

export default AboutPage;
