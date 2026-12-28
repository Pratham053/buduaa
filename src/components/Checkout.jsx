import { useState } from "react";
import { Link } from "react-router";
import { supabase } from "../supabase";

const input = "w-full rounded-2xl border-2 border-ink px-4 py-3";
const button = "mt-8 inline-block rounded-full bg-lime px-8 py-4 font-bold";

export default function Checkout({ items, onOrder, session }) {
  const [code, setCode] = useState("");
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = code.trim().toUpperCase() === "BUDUAA10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= 1999 ? 0 : 99;

  function message(title, to, label) {
    return (
      <section className="px-6 py-24 text-center">
        <h1 className="font-display text-5xl">{title}</h1>
        <Link to={to} className={button}>{label}</Link>
      </section>
    );
  }

  if (orderId) return message(`ORDER #${orderId} PLACED`, "/account", "View my orders");
  if (!items.length) return message("YOUR BAG IS EMPTY", "/shop", "Go shopping");
  if (session === undefined) return <p className="p-10">Loading...</p>;
  if (!session) return message("LOG IN TO ORDER", "/login", "Log in");

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(e.target);
    const { data, error } = await supabase.rpc("place_order", {
      p_name: form.get("name"),
      p_phone: form.get("phone"),
      p_address: form.get("address"),
      p_pincode: form.get("pincode"),
      p_coupon: code,
      p_items: items.map(({ id, size, qty }) => ({ id, size, qty })),
    });
    setBusy(false);
    if (error) return setError(error.message);
    setOrderId(data);
    onOrder();
  }

  return (
    <section className="grid gap-10 p-6 md:grid-cols-2">
      <form onSubmit={submit} className="space-y-4">
        <h1 className="font-display text-5xl">CHECKOUT</h1>
        <input name="name" required minLength={2} placeholder="Full name" className={input} />
        <input name="phone" required pattern="[0-9]{10}" title="10 digit phone number" placeholder="Phone number" className={input} />
        <textarea name="address" required minLength={10} placeholder="Full address" className={input} />
        <input name="pincode" required pattern="[0-9]{6}" title="6 digit pincode" placeholder="Pincode" className={input} />
        <p className="font-bold">Payment: Cash on Delivery</p>
        <p role="alert" className="text-pink">{error}</p>
        <button disabled={busy} className="w-full rounded-full bg-blue py-4 font-bold text-white disabled:opacity-40">
          {busy ? "Placing order..." : "Place order"}
        </button>
      </form>
      <div className="h-fit rounded-3xl border-2 border-ink p-6">
        <h2 className="font-display text-3xl">SUMMARY</h2>
        {items.map((i) => (
          <p key={`${i.id}-${i.size}`} className="mt-3 flex justify-between">
            <span>{i.name} ({i.size}) × {i.qty}</span><span>₹{i.price * i.qty}</span>
          </p>
        ))}
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" className={`${input} mt-6`} />
        <p className="mt-4">Discount: −₹{discount}</p>
        <p>Shipping: {shipping ? `₹${shipping}` : "Free"}</p>
        <p className="mt-2 text-3xl font-bold">Total: ₹{subtotal - discount + shipping}</p>
      </div>
    </section>
  );
}