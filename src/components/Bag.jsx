import { Link } from "react-router";
export default function Bag({ open, items, onClose, onChange }) {
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const left = Math.max(1999 - total, 0);

  return (
    <div
      className={`fixed inset-0 z-20 transition-all duration-300 ${open ? "visible" : "invisible"}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white p-6 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-4xl">YOUR BAG</h2>
          <button onClick={onClose} aria-label="Close bag" className="text-2xl">
            ✕
          </button>
        </div>

        <p className="mt-4 font-bold">
          {left ? `Add ₹${left} for free shipping` : "You got free shipping!"}
        </p>
        <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-ink">
          <div
            className="h-full bg-pink transition-all"
            style={{ width: `${Math.min((total / 1999) * 100, 100)}%` }}
          />
        </div>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 && (
            <p className="mt-8">Your bag is empty. Go find your fit.</p>
          )}
          {items.map((i) => (
            <div
              key={`${i.id}-${i.size}`}
              className="flex items-center gap-4 border-b py-4"
            >
              <div
                className="h-16 w-14 rounded-xl"
                style={{ background: i.color }}
              />
              <div className="flex-1">
                <p className="font-bold">{i.name}</p>
                <p>
                  {i.size} · ₹{i.price}
                </p>
              </div>
              <button
                onClick={() => onChange(i, -1)}
                aria-label="Remove one"
                className="h-8 w-8 rounded-full border-2 border-ink"
              >
                −
              </button>
              <span>{i.qty}</span>
              <button
                onClick={() => onChange(i, 1)}
                aria-label="Add one"
                className="h-8 w-8 rounded-full border-2 border-ink"
              >
                +
              </button>
            </div>
          ))}
        </div>

        <p className="my-4 text-2xl font-bold">Total: ₹{total}</p>
        {items.length > 0 && (
          <Link
            to="/checkout"
            onClick={onClose}
            className="rounded-full bg-blue py-4 text-center font-bold text-white"
          >
            Checkout
          </Link>
        )}
      </aside>
    </div>
  );
}
