import { useState } from "react";
import { useParams, Link } from "react-router";
import { Heart, Truck, RotateCcw } from "lucide-react";
import { products } from "../data/products";
import Gallery from "./Gallery";
import ProductCard from "./ProductCard";

const chart = { S: 38, M: 40, L: 42, XL: 44 }; // sample chest sizes in inches

export default function ProductPage({ onAdd, saved = [], onSave = () => {} }) {
  const { id } = useParams();
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const p = products.find((x) => x.id === Number(id));

  if (!p) return <p className="p-10">Product not found. <Link to="/shop" className="underline">Back to shop</Link></p>;

  const similar = products.filter((x) => x.category === p.category && x.id !== p.id);
  const liked = saved.includes(p.id);
  const info = [
    ["Description", p.description || "Description coming soon."],
    ["Fabric and care", p.care || "Care details coming soon."],
    ["Shipping and returns", "Free shipping over ₹1999. 7 day easy returns."],
  ];

  function addToBag() {
    for (let i = 0; i < qty; i++) onAdd({ ...p, size });
  }

  return (
    <div className="px-6 py-6">
      <p className="mb-4 text-sm text-gray-500">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {p.name}
      </p>
      <section className="grid gap-10 md:grid-cols-2">
        <div className="w-full max-w-xl"><Gallery p={p} /></div>
        <div>
          <h1 className="font-display text-5xl">{p.name}</h1>
          <p className="text-gray-500">{p.gender} · {p.category}</p>
          <p className="mt-3 text-3xl font-bold">₹{p.price}</p>

          <p className="mt-6 font-bold">Pick your size</p>
          <div className="mt-2 flex gap-3">
            {Object.keys(chart).map((s) => (
              <button key={s} onClick={() => setSize(s)}
                className={`h-12 w-12 rounded-full border-2 border-ink font-bold ${size === s ? "bg-ink text-white" : "hover:bg-lime"}`}>
                {s}
              </button>
            ))}
          </div>
          <details className="mt-3">
            <summary className="cursor-pointer underline">Size guide</summary>
            {Object.entries(chart).map(([s, c]) => <p key={s}>{s}: chest {c} in</p>)}
          </details>

          <div className="mt-6 flex items-center gap-4">
            <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less" className="h-10 w-10 rounded-full bg-gray-100">−</button>
            <b>{qty}</b>
            <button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="More" className="h-10 w-10 rounded-full bg-gray-100">+</button>
          </div>

          <div className="mt-6 flex gap-3">
            <button disabled={!size} onClick={addToBag} className="flex-1 rounded-full bg-blue py-4 font-bold text-white disabled:opacity-40">
              {size ? "Add to bag" : "Select a size"}
            </button>
            <button onClick={() => onSave(p.id)} aria-label="Save to wishlist" aria-pressed={liked} className="rounded-full border-2 border-ink px-5">
              <Heart className={liked ? "fill-pink text-pink" : ""} />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-6 text-sm font-bold">
            <p className="flex gap-2"><Truck size={20} /> Free shipping over ₹1999</p>
            <p className="flex gap-2"><RotateCcw size={20} /> 7 day returns</p>
          </div>

          <div className="mt-8">
            {info.map(([title, text]) => (
              <details key={title} className="border-b py-4">
                <summary className="cursor-pointer font-bold">{title}</summary>
                <p className="mt-2">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {similar.length > 0 && <h2 className="mt-16 text-center font-display text-4xl">YOU MAY ALSO LIKE</h2>}
      <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {similar.map((x) => <ProductCard key={x.id} p={x} saved={saved.includes(x.id)} onSave={onSave} />)}
      </div>
    </div>
  );
}