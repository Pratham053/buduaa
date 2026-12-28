import { Link } from "react-router";
import { Heart } from "lucide-react";
import ProductImage from "./ProductImage";

export default function ProductCard({ p, saved, onSave }) {
  return (
    <article className="group relative">
      <Link to={`/product/${p.id}`}>
        <div style={{ background: p.color }} className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl text-center font-display text-3xl transition group-hover:shadow-xl">
          <ProductImage p={p} />
        </div>
        <h3 className="mt-3 font-bold">{p.name}</h3>
        <p className="text-sm text-gray-500">{p.category}</p>
        <p className="font-bold">₹{p.price}</p>
      </Link>
      <button onClick={() => onSave(p.id)} aria-label={`Save ${p.name}`} aria-pressed={saved}
        className="absolute right-3 top-3 rounded-full bg-white p-2 shadow active:scale-90">
        <Heart size={20} className={saved ? "fill-pink text-pink" : ""} />
      </button>
    </article>
  );
}