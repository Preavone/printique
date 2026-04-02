import { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/data/products";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "T-shirt", "Mug", "Frame", "Hoodie", "Keychain"];
const occasions = [
  "All",
  "Birthday",
  "Anniversary",
  "Love",
  "Friendship",
  "Festivals",
  "Custom",
];

const CatalogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const { addItem } = useCart();
  const { requireAuth } = useAuth();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const searchText = params.get("search")?.toLowerCase() || "";

  const filtered = products.filter((p) => {
    const catMatch =
      selectedCategory === "All" || p.category === selectedCategory;
    const occMatch =
      selectedOccasion === "All" || p.occasion === selectedOccasion;
    const searchMatch =
      !searchText ||
      p.name.toLowerCase().includes(searchText) ||
      p.description.toLowerCase().includes(searchText);
    return catMatch && occMatch && searchMatch;
  });

  const handleAddToCart = (product: (typeof products)[0]) => {
    if (!requireAuth()) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Product <span className="text-gradient-red">Catalog</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Browse our collection of personalized merchandise
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-64 shrink-0 space-y-6">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                <Filter className="w-4 h-4" /> Filters
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-3">Product Type</h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-lg text-sm text-left transition-all ${
                        selectedCategory === cat
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-muted"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-3">Occasion</h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {occasions.map((occ) => (
                    <button
                      key={occ}
                      onClick={() => setSelectedOccasion(occ)}
                      className={`px-4 py-2 rounded-lg text-sm text-left transition-all ${
                        selectedOccasion === occ
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-muted"
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group bg-card rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button
                          size="icon"
                          variant="outline"
                          className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        {product.occasion}
                      </p>
                      <h3 className="font-medium text-sm mb-1">
                        {product.name}
                      </h3>
                      <p className="text-primary font-bold text-lg mb-3">
                        ₹{product.price}
                      </p>
                      <Button
                        onClick={() => handleAddToCart(product)}
                        className="w-full bg-gradient-red text-primary-foreground text-sm font-semibold hover:opacity-90"
                        size="sm"
                      >
                        <ShoppingBag className="w-4 h-4 mr-1" /> Add to Cart
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  <p className="text-lg">
                    No products found with selected filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CatalogPage;
