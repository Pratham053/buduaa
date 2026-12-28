import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Heart, ShoppingBag, Search, User } from "lucide-react";

const badge = "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink px-1 text-xs font-bold text-white";

export default function Navbar({ count, savedCount, isAdmin, onOpen }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function search(e) {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-8 gap-y-3 bg-white px-6 py-4 shadow-sm">
      <Link to="/" className="font-display text-4xl text-blue">BUDUAA</Link>
      <nav className="flex gap-6 font-bold uppercase">
        <Link to="/shop?for=Men" className="hover:text-pink">Men</Link>
        <Link to="/shop?for=Women" className="hover:text-pink">Women</Link>
        <Link to="/shop" className="hover:text-pink">All</Link>
        <Link to="/account" aria-label="My account"><User /></Link>
        {isAdmin && <Link to="/admin" className="rounded-full bg-lime px-3 text-ink">Admin</Link>}
      </nav>
      <form onSubmit={search} className="order-last flex w-full items-center rounded-full bg-gray-100 px-4 md:order-none md:ml-auto md:w-96">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What are you looking for?" aria-label="Search" className="w-full bg-transparent py-3 outline-none" />
        <button aria-label="Submit search"><Search size={20} /></button>
      </form>
      <div className="ml-auto flex gap-6 md:ml-0">
        <Link to="/wishlist" aria-label="Wishlist" className="relative">
          <Heart />{savedCount > 0 && <span className={badge}>{savedCount}</span>}
        </Link>
        <button onClick={onOpen} aria-label="Open bag" className="relative">
          <ShoppingBag />{count > 0 && <span className={badge}>{count}</span>}
        </button>
      </div>
    </header>
  );
}