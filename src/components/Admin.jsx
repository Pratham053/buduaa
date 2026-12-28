import { useState, useEffect } from "react";
import { Navigate } from "react-router";
import { supabase } from "../supabase";

const statuses = ["Placed", "Packed", "Shipped", "Delivered", "Cancelled"];

export default function Admin({ session }) {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const userId = session?.user.id;

  async function load() {
    const { data, error } = await supabase.rpc("admin_orders");
    setError(error ? error.message : "");
    if (!error) setOrders(data);
  }

  useEffect(() => {
    if (!userId) return;
    load();
    const timer = setInterval(load, 30000); // checks for new orders
    return () => clearInterval(timer);
  }, [userId]);

  if (session === undefined) return <p className="p-10">Loading...</p>;
  if (!session) return <Navigate to="/login" replace />;

  async function setStatus(id, status) {
    const { error } = await supabase.rpc("admin_set_status", { p_order: id, p_status: status });
    if (error) return setError(error.message);
    load();
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-display text-5xl">ALL ORDERS</h1>
      <p role="alert" className="mt-3 text-pink">{error}</p>
      {!orders && !error && <p>Loading orders...</p>}
      {orders?.length === 0 && <p>No orders yet.</p>}
      {orders?.map((o) => (
        <article key={o.id} className="mt-4 rounded-2xl border-2 border-ink p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <b>Order #{o.id} · {new Date(o.created_at).toLocaleString("en-IN")}</b>
            <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}
              aria-label={`Status of order ${o.id}`} className="rounded-full bg-lime px-4 py-2 font-bold">
              {statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <p className="mt-3">{o.full_name} · <a href={`tel:${o.phone}`} className="underline">{o.phone}</a></p>
          <p>{o.address}, {o.pincode}</p>
          <ul className="mt-3">
            {o.items?.map((i) => <li key={i.id}>{i.name} ({i.size}) × {i.qty}</li>)}
          </ul>
          <p className="mt-3 text-xl font-bold">Collect ₹{o.total} (COD)</p>
        </article>
      ))}
    </section>
  );
}