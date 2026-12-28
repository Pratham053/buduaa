import { useState, useEffect } from "react";
import { supabase } from "../supabase";

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.from("orders").select("*, order_items(*)").order("created_at", { ascending: false })
      .then(({ data, error }) => (error ? setError(error.message) : setOrders(data)));
  }, []);

  if (error) return <p className="mt-6 text-pink">{error}</p>;
  if (!orders) return <p className="mt-6">Loading orders...</p>;

  return (
    <div className="mt-10">
      <h2 className="font-display text-3xl">MY ORDERS</h2>
      {orders.length === 0 && <p className="mt-3">No orders yet.</p>}
      {orders.map((o) => (
        <div key={o.id} className="mt-4 rounded-2xl border-2 border-ink p-4">
          <p className="flex justify-between font-bold"><span>Order #{o.id}</span><span>{o.status}</span></p>
          <p className="text-sm text-gray-500">{new Date(o.created_at).toLocaleDateString("en-IN")}</p>
          {o.order_items.map((i) => <p key={i.id}>{i.name} ({i.size}) × {i.qty}</p>)}
          <p className="mt-2 font-bold">Total: ₹{o.total}</p>
        </div>
      ))}
    </div>
  );
}