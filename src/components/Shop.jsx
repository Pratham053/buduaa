import { useState } from "react";
import { useSearchParams } from "react-router";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

const categories = ["All", "Tees", "Hoodies", "Bottoms", "Dresses"];

export default function Shop({ saved, onSave }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [params] = useSearchParams();
  const who = params.get("for");
  const q = (params.get("q") || "").toLowerCase();

  const list = products.filter((p) =>
    (category === "All" || p.category === category) &&
    (!who || p.gender === who || p.gender === "Unisex") &&
    p.name.toLowerCase().includes(q)
  );
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  return (
    <section className="px-6 py-12">
      <h2 className="text-center font-display text-4xl">{who ? `FOR ${who.toUpperCase()}` : "THE COLLECTION"}</h2>
      <div className="my-8 flex flex-wrap justify-center gap-3">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)}
            className={`rounded-full px-5 py-2 font-bold ${category === c ? "bg-ink text-white" : "bg-gray-100 hover:bg-gray-200"}`}>
            {c}
          </button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="rounded-full bg-gray-100 px-4 py-2 font-bold">
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {list.length === 0 && <p className="text-center">No matches. Try another search or category.</p>}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.id} p={p} saved={saved.includes(p.id)} onSave={onSave} />)}
      </div>
    </section>
  );
}