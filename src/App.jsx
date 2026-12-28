import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import ProductPage from "./components/ProductPage";
import Bag from "./components/Bag";
import Checkout from "./components/Checkout";
import Wishlist from "./components/Wishlist";
import Footer from "./components/Footer";
import { About, Contact, NotFound } from "./components/Pages";
import ErrorBoundary from "./components/ErrorBoundary";
import Auth from "./components/Auth";
import Account from "./components/Account";
import Admin from "./components/Admin";
import { supabase } from "./supabase";
import Reviews from "./components/Reviews";

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [bag, setBag] = useState(() => load("buduaa-bag"));
  const [saved, setSaved] = useState(() => load("buduaa-saved"));
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(supabase ? undefined : null);
  const [check, setCheck] = useState({ id: null, admin: false });
  const { pathname } = useLocation();

  const userId = session?.user.id;
  // undefined means we're still checking
  const isAdmin = !userId
    ? false
    : check.id === userId
      ? check.admin
      : undefined;

  useEffect(() => {
    localStorage.setItem("buduaa-bag", JSON.stringify(bag));
    localStorage.setItem("buduaa-saved", JSON.stringify(saved));
  }, [bag, saved]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((event, s) =>
      setSession(s),
    );
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    supabase
      .rpc("is_admin")
      .then(({ data }) => setCheck({ id: userId, admin: data === true }));
  }, [userId]);

  function change(product, amount) {
    setBag((old) => {
      const same = (i) => i.id === product.id && i.size === product.size;
      if (!old.some(same)) return [...old, { ...product, qty: 1 }];
      return old
        .map((i) => (same(i) ? { ...i, qty: i.qty + amount } : i))
        .filter((i) => i.qty > 0);
    });
  }

  function add(product) {
    change(product, 1);
    setOpen(true);
  }

  function toggleSave(id) {
    setSaved((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  }

  const count = bag.reduce((sum, i) => sum + i.qty, 0);
  const shop = <Shop saved={saved} onSave={toggleSave} />;

  let login = <Auth session={session} />;
  if (isAdmin === undefined) login = <p className="p-10">Loading...</p>;
  if (isAdmin) login = <Navigate to="/admin" replace />;

  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar
        count={count}
        savedCount={saved.length}
        isAdmin={isAdmin}
        onOpen={() => setOpen(true)}
      />
      <ErrorBoundary key={pathname}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                {shop}
              </>
            }
          />
          <Route path="/shop" element={shop} />
          <Route
            path="/product/:id"
            element={
              <>
                <ProductPage
                  key={pathname}
                  onAdd={add}
                  saved={saved}
                  onSave={toggleSave}
                />
                <Reviews
                  key={"reviews" + pathname}
                  session={session}
                  isAdmin={isAdmin}
                />
              </>
            }
          />
          <Route
            path="/wishlist"
            element={<Wishlist saved={saved} onSave={toggleSave} />}
          />
          <Route
            path="/checkout"
            element={
              <Checkout
                items={bag}
                session={session}
                onOrder={() => setBag([])}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={login} />
          <Route path="/account" element={<Account session={session} />} />
          <Route path="/admin" element={<Admin session={session} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
      <Footer />
      <Bag
        open={open}
        items={bag}
        onClose={() => setOpen(false)}
        onChange={change}
      />
    </div>
  );
}
