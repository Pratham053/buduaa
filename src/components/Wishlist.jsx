import { Link } from "react-router";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function Wishlist({ saved, onSave }) {
  const list = products.filter((p) => saved.includes(p.id));

  return (
    <section className="px-6 py-12">
      <h1 className="font-display text-5xl">YOUR WISHLIST</h1>
      {list.length === 0 && (
        <p className="mt-6">Nothing saved yet. <Link to="/shop" className="font-bold underline">Go shopping</Link></p>
      )}
      <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.id} p={p} saved onSave={onSave} />)}
      </div>
    </section>
  );
}