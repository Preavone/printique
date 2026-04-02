import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BestSellers from "@/components/BestSellers";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <BestSellers />

      {/* About Preview */}
      <section className="py-24">
        <div className="container max-w-3xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            The <span className="text-gradient-red">Printique</span> Story
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Printique helps people turn their memories into wearable merchandise
            using AI-powered design and print-on-demand technology. Every
            product is crafted with love, printed with precision, and delivered
            with care.
          </p>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-24 bg-card/30">
        <div className="container max-w-2xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Get in <span className="text-gradient-red">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Have questions? We'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@printique.com"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-red text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
