import { motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle,
  Package,
  Truck,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

const orderSteps = [
  { key: "confirmed", label: "Order Confirmed", icon: CheckCircle },
  { key: "processing", label: "Processing", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: MapPin },
] as const;

const CartDrawer = () => {
  const {
    items,
    removeItem,
    updateQuantity,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    lastOrder,
    clearLastOrder,
  } = useCart();

  const currentStepIndex = lastOrder
    ? orderSteps.findIndex((s) => s.key === lastOrder.status)
    : -1;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-display text-xl font-bold text-gradient-red">
                Your Cart
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Order Confirmation */}
            {lastOrder && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 border-b border-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">
                      Order Placed! 🎉
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Order ID: {lastOrder.id}
                    </p>
                  </div>
                </div>

                {/* Status Timeline */}
                <div className="space-y-0">
                  {orderSteps.map((step, i) => {
                    const isActive = i <= currentStepIndex;
                    const Icon = step.icon;
                    return (
                      <div key={step.key} className="flex items-start gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center ${isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          {i < orderSteps.length - 1 && (
                            <div
                              className={`w-0.5 h-6 ${i < currentStepIndex ? "bg-primary" : "bg-muted"}`}
                            />
                          )}
                        </div>
                        <p
                          className={`text-sm pt-1 ${isActive ? "text-foreground font-medium" : "text-muted-foreground"}`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Order Items Summary */}
                <div className="mt-4 p-3 bg-secondary rounded-lg space-y-1">
                  {lastOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-xs text-muted-foreground"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm font-bold pt-1 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">
                      ₹{lastOrder.totalPrice}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={clearLastOrder}
                  variant="outline"
                  size="sm"
                  className="w-full mt-3 border-border text-muted-foreground"
                >
                  Dismiss
                </Button>
              </motion.div>
            )}

            {items.length === 0 && !lastOrder ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <ShoppingBag className="w-16 h-16" />
                <p className="font-medium">Your cart is empty</p>
                <Button
                  onClick={() => setIsCartOpen(false)}
                  variant="outline"
                  className="border-primary text-primary"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : items.length === 0 && lastOrder ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                <ShoppingBag className="w-16 h-16" />
                <p className="font-medium">Start a new order</p>
                <Button
                  onClick={() => setIsCartOpen(false)}
                  variant="outline"
                  className="border-primary text-primary"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 bg-secondary rounded-lg p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium truncate">
                          {item.name}
                        </h3>
                        <p className="text-primary font-bold">₹{item.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-border"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-border"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-border space-y-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">₹{totalPrice}</span>
                  </div>
                  <Button
                    asChild
                    className="w-full bg-gradient-red text-primary-foreground font-semibold hover:opacity-90 glow-red"
                    size="lg"
                  >
                    <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                      Proceed to Checkout
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
