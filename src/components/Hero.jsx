import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, Truck, RotateCcw, BadgePercent } from "lucide-react";
import { banners } from "../data/banners";

const perks = [
  [BadgePercent, "10% off with BUDUAA10"],
  [RotateCcw, "7 day easy returns"],
  [Truck, "Free shipping over ₹1999"],
];

export default function Hero() {
  const [n, setN] = useState(0);
  const go = (step) => setN((old) => (old + step + banners.length) % banners.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(1), 4000);
    return () => clearTimeout(timer);
  }, [n]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${n * 100}%)` }}>
          {banners.map((b, i) => (
            <Link key={b.title} to={b.to} inert={i !== n}
              className="relative flex h-[65vh] min-h-96 w-full shrink-0 items-center text-white"
              style={{ backgroundColor: b.color, backgroundImage: `url(${b.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="relative px-16">
                <p className="text-2xl md:text-4xl">{b.small}</p>
                <h2 className="font-display text-6xl md:text-9xl">{b.title}</h2>
                <p className="mt-4 text-lg md:text-2xl">{b.tags}</p>
                <span className="mt-6 inline-block rounded-full bg-lime px-8 py-3 font-bold text-ink">Shop now</span>
              </div>
            </Link>
          ))}
        </div>
        <button onClick={() => go(-1)} aria-label="Previous banner" className="absolute left-3 top-1/2 text-white">
          <ChevronLeft size={40} />
        </button>
        <button onClick={() => go(1)} aria-label="Next banner" className="absolute right-3 top-1/2 text-white">
          <ChevronRight size={40} />
        </button>
      </section>

      <div className="flex justify-center gap-3 py-4">
        {banners.map((b, i) => (
          <button key={b.title} onClick={() => setN(i)} aria-label={`Banner ${i + 1}`}
            className={`h-3 rounded-full transition-all ${i === n ? "w-8 bg-blue" : "w-3 bg-gray-300"}`} />
        ))}
      </div>

      <div className="grid gap-4 bg-blue/5 px-6 py-6 sm:grid-cols-3">
        {perks.map(([Icon, label]) => (
          <p key={label} className="flex items-center justify-center gap-3 font-bold">
            <Icon size={32} /> {label}
          </p>
        ))}
      </div>
    </>
  );
}