import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { Star } from "lucide-react";
import { supabase } from "../supabase";

function Stars({ value }) {
  return (
    <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={18} className={n <= Math.round(value) ? "fill-pink text-pink" : "text-gray-300"} />
      ))}
    </span>
  );
}

export default function Reviews({ session, isAdmin }) {
  const productId = Number(useParams().id);
  const userId = session?.user.id;
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const mine = reviews.find((r) => r.user_id === userId);

  async function load() {
    if (!supabase) return;
    const { data, error } = await supabase.from("reviews").select("*")
      .eq("product_id", productId).order("created_at", { ascending: false });
    if (error) return setMessage(error.message);
    setReviews(data);
  }

  useEffect(() => { load(); }, [productId]);

  useEffect(() => {
    setRating(mine?.rating || 0);
    setComment(mine?.comment || "");
  }, [mine?.id]);

  async function submit(e) {
    e.preventDefault();
    if (!rating) return setMessage("Tap a star to rate.");
    const { error } = await supabase.from("reviews")
      .upsert({ product_id: productId, rating, comment: comment.trim() }, { onConflict: "product_id,user_id" });
    setMessage(error ? error.message : "Thanks for your review!");
    if (!error) load();
  }

  async function remove(r) {
    const { error } = await supabase.from("reviews").delete().eq("id", r.id);
    if (error) return setMessage(error.message);
    if (r.user_id === userId) { setRating(0); setComment(""); }
    load();
  }

  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h2 className="font-display text-4xl">REVIEWS</h2>
      <p className="mt-2 flex items-center gap-2">
        <Stars value={average} />
        {reviews.length ? `${average.toFixed(1)} from ${reviews.length} review(s)` : "No reviews yet. Be the first."}
      </p>

      {session ? (
        <form onSubmit={submit} className="mt-6 rounded-2xl bg-gray-100 p-5">
          <p className="font-bold">{mine ? "Edit your review" : "Write a review"}</p>
          <div className="my-3 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`} aria-pressed={rating === n}>
                <Star size={30} className={n <= rating ? "fill-pink text-pink" : "text-gray-400"} />
              </button>
            ))}
          </div>
          <textarea required minLength={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)}
            placeholder="How was the fit and fabric?" className="w-full rounded-xl bg-white p-3" />
          <button className="mt-3 rounded-full bg-blue px-6 py-3 font-bold text-white">
            {mine ? "Update review" : "Post review"}
          </button>
        </form>
      ) : (
        <p className="mt-6"><Link to="/login" className="font-bold underline">Log in</Link> to write a review.</p>
      )}
      <p role="status" className="mt-3">{message}</p>

      {reviews.map((r) => (
        <article key={r.id} className="border-b py-5">
          <Stars value={r.rating} />
          <p className="font-bold">
            {r.name}
            {r.verified && <span className="ml-2 rounded-full bg-lime px-2 py-1 text-xs">Verified buyer</span>}
          </p>
          <p className="mt-1 break-words">{r.comment}</p>
          <p className="mt-1 text-sm text-gray-500">{new Date(r.created_at).toLocaleDateString("en-IN")}</p>
          {(isAdmin || r.user_id === userId) && (
            <button onClick={() => remove(r)} className="mt-1 text-sm underline">Delete</button>
          )}
        </article>
      ))}
    </section>
  );
}