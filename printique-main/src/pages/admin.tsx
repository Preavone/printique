import React, { useEffect, useState } from "react";
import { useAuth, UserProfile } from "@/contexts/AuthContext";
import { getAllOrders } from "@/contexts/CartContext";
import { Order } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const { user, getAllProfiles, upsertProfile } = useAuth();
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // redirect non-admins
  useEffect(() => {
    if (user && !user.isAdmin) {
      navigate("/");
    }
  }, [user, navigate]);

  // load data from localStorage
  const loadData = () => {
    const p = getAllProfiles ? getAllProfiles() : [];
    setProfiles(
      p.sort((a, b) => (b.lastLogin || "").localeCompare(a.lastLogin || "")),
    );
    setOrders(getAllOrders());
  };

  useEffect(() => {
    loadData();
    const handler = (e: StorageEvent) => {
      if (
        e.key &&
        (e.key.startsWith("userProfiles") || e.key.startsWith("orders_"))
      ) {
        loadData();
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const changeAdmin = (profile: UserProfile, isAdmin: boolean) => {
    const updated = { ...profile, isAdmin };
    upsertProfile && upsertProfile(updated);
    loadData();
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    // find order and modify in its user's storage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("orders_")) {
        const stored = localStorage.getItem(key);
        if (stored) {
          try {
            const parsed: Order[] = JSON.parse(stored);
            const idx = parsed.findIndex((o) => o.id === orderId);
            if (idx >= 0) {
              parsed[idx].status = status;
              localStorage.setItem(key, JSON.stringify(parsed));
              break;
            }
          } catch {}
        }
      }
    }
    loadData();
  };

  if (!user) {
    return <div className="p-10">Loading...</div>;
  }

  if (!user.isAdmin) {
    return <div className="p-10">Access denied.</div>;
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-semibold mb-4">User Profiles</h2>
          <table className="w-full table-auto text-left">
            <thead>
              <tr>
                <th className="px-2 py-1">Name</th>
                <th className="px-2 py-1">Email</th>
                <th className="px-2 py-1">Last Login</th>
                <th className="px-2 py-1">Admin</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((p) => (
                <tr key={p.id} className="border-b border-zinc-700">
                  <td className="px-2 py-1">{p.name}</td>
                  <td className="px-2 py-1">{p.email}</td>
                  <td className="px-2 py-1">
                    {p.lastLogin ? new Date(p.lastLogin).toLocaleString() : "-"}
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="checkbox"
                      checked={!!p.isAdmin}
                      onChange={(e) => changeAdmin(p, e.target.checked)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Orders (all users)</h2>
          <table className="w-full table-auto text-left">
            <thead>
              <tr>
                <th className="px-2 py-1">Order ID</th>
                <th className="px-2 py-1">Total</th>
                <th className="px-2 py-1">Status</th>
                <th className="px-2 py-1">Placed</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-zinc-700">
                  <td className="px-2 py-1">{o.id}</td>
                  <td className="px-2 py-1">${o.totalPrice.toFixed(2)}</td>
                  <td className="px-2 py-1">
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(
                          o.id,
                          e.target.value as Order["status"],
                        )
                      }
                      className="bg-secondary text-black rounded"
                    >
                      <option value="confirmed">confirmed</option>
                      <option value="processing">processing</option>
                      <option value="shipped">shipped</option>
                      <option value="delivered">delivered</option>
                    </select>
                  </td>
                  <td className="px-2 py-1">{o.placedAt.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default Admin;
