import { Link } from "react-router";
import { Truck, RotateCcw, Banknote, ArrowUp } from "lucide-react";

// Add your aunt's real links here, e.g. ["Instagram", "https://instagram.com/yourname"]
const socials = [];

const perks = [
  [Truck, "Free shipping", "On orders over ₹1999"],
  [RotateCcw, "Easy returns", "Within 7 days"],
  [Banknote, "Cash on Delivery", "Pay when it arrives"],
];

const columns = [
  ["Shop", [["Men", "/shop?for=Men"], ["Women", "/shop?for=Women"], ["All products", "/shop"]]],
  ["My stuff", [["My account", "/account"], ["Wishlist", "/wishlist"], ["Checkout", "/checkout"]]],
  ["BUDUAA", [["About us", "/about"], ["Contact", "/contact"]]],
];

export default function Footer() {
  return (
    <footer className="mt-20 overflow-hidden bg-ink text-white">
      <div className="grid gap-6 bg-blue px-6 py-8 sm:grid-cols-3">
        {perks.map(([Icon, title, text]) => (
          <div key={title} className="flex items-center gap-4">
            <Icon size={36} className="text-lime" />
            <div>
              <p className="font-bold">{title}</p>
              <p className="text-sm text-white/70">{text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="font-display text-5xl leading-tight">
            TOO LOUD TO<br /><span className="text-lime">BLEND IN.</span>
          </h2>
          <p className="mt-4 max-w-sm text-white/70">
            Bold fits at pocket-friendly prices, made for people who like to stand out.
          </p>
          <Link to="/shop" className="mt-6 inline-block rounded-full bg-pink px-8 py-3 font-bold transition hover:-rotate-3">
            Shop the drop
          </Link>
        </div>

        {columns.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="font-bold uppercase text-lime">{title}</p>
            {links.map(([label, to]) => (
              <Link key={label} to={to} className="mt-3 block text-white/70 hover:text-white">
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 px-6 py-6 text-sm">
        <p className="text-white/70">© {new Date().getFullYear()} BUDUAA. All rights reserved.</p>
        <div className="flex gap-6">
          {socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="hover:text-lime">{name}</a>
          ))}
        </div>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 rounded-full border border-white px-4 py-2 font-bold hover:bg-white hover:text-ink">
          Back to top <ArrowUp size={16} />
        </button>
      </div>

      <p aria-hidden="true" className="select-none text-center font-display text-[24vw] leading-[1.1] text-white/10">
        BUDUAA
      </p>
    </footer>
  );
}