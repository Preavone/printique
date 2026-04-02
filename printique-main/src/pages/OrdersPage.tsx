import { motion } from "framer-motion";
import {
  Package,
  CheckCircle,
  Truck,
  MapPin,
  Clock,
  ShoppingBag,
} from "lucide-react";
import { useCart, Order } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const statusConfig = {
  confirmed: {
    label: "Order Confirmed",
    icon: CheckCircle,
    color: "text-primary",
  },
  processing: { label: "Processing", icon: Package, color: "text-yellow-400" },
  shipped: { label: "Shipped", icon: Truck, color: "text-blue-400" },
  delivered: { label: "Delivered", icon: MapPin, color: "text-green-400" },
};

const OrderCard = ({ order }: { order: Order }) => {
  const config = statusConfig[order.status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border border-border p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-semibold text-sm">{order.id}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <Clock className="w-3 h-3" />
            {order.placedAt.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <div
          className={`flex items-center gap-1.5 text-sm font-medium ${config.color}`}
        >
          <Icon className="w-4 h-4" />
          {config.label}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 rounded-md object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{item.name}</p>
              <p className="text-xs text-muted-foreground">
                Qty: {item.quantity}
              </p>
            </div>
            <p className="text-sm font-semibold">
              ₹{item.price * item.quantity}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-border">
        <span className="text-sm text-muted-foreground">Total</span>
        <span className="text-lg font-bold text-primary">
          ₹{order.totalPrice}
        </span>
      </div>
    </motion.div>
  );
};

const OrdersPage = () => {
  const { orders } = useCart();
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl font-bold mb-2">
              My <span className="text-gradient-red">Orders</span>
            </h1>
            <p className="text-muted-foreground mb-8">
              Track and view your order history
            </p>

            {!isLoggedIn ? (
              <div className="text-center py-20">
                <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  Please log in to view your orders
                </p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20">
                <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No orders yet</p>
                <Button
                  asChild
                  variant="outline"
                  className="border-primary text-primary"
                >
                  <Link to="/catalog">Start Shopping</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrdersPage;
