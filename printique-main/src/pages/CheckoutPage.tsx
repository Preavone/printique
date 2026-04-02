import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CheckoutPage = () => {
  const { items, totalPrice, placeOrder, setIsCartOpen } = useCart();
  const { requireAuth, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const handlePlaceOrder = () => {
    if (!requireAuth()) return;
    placeOrder();
    toast.success("Order placed successfully! 🎉");
    setIsCartOpen(true);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16 container text-center">
          <h1 className="font-display text-3xl font-bold mb-4">
            Your cart is empty
          </h1>
          <p className="text-muted-foreground">
            Add some products to proceed to checkout.
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl font-bold mb-8">
              <span className="text-gradient-red">Checkout</span>
            </h1>

            {!isLoggedIn && (
              <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20 text-sm text-primary">
                ⚠️ You need to log in before placing an order. Click the user
                icon to sign in.
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="font-semibold text-lg">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">First Name</Label>
                    <Input className="bg-secondary border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Last Name</Label>
                    <Input className="bg-secondary border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Address</Label>
                  <Input className="bg-secondary border-border" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">City</Label>
                    <Input className="bg-secondary border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">PIN Code</Label>
                    <Input className="bg-secondary border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Phone</Label>
                  <Input className="bg-secondary border-border" />
                </div>

                <h2 className="font-semibold text-lg pt-4">Payment Method</h2>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                  className="space-y-3"
                >
                  {[
                    { value: "upi", label: "UPI" },
                    { value: "card", label: "Credit / Debit Card" },
                    { value: "cod", label: "Cash on Delivery" },
                  ].map((opt) => (
                    <div
                      key={opt.value}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary"
                    >
                      <RadioGroupItem value={opt.value} id={opt.value} />
                      <Label htmlFor={opt.value} className="cursor-pointer">
                        {opt.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
                  <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-muted-foreground">
                          {item.name} × {item.quantity}
                        </span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">₹{totalPrice}</span>
                  </div>
                  <Button
                    onClick={handlePlaceOrder}
                    className="w-full mt-6 bg-gradient-red text-primary-foreground font-semibold hover:opacity-90 glow-red"
                    size="lg"
                  >
                    Place Order
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
