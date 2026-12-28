import { useState } from "react";
import { Navigate } from "react-router";
import { supabase } from "../supabase";

const input = "w-full rounded-2xl border-2 border-ink px-4 py-3";

export default function Auth({ session }) {
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  if (session) return <Navigate to="/account" replace />;
  if (!supabase) return <p className="p-10">Add your Supabase keys to .env.local, then restart npm run dev.</p>;

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const { data, error } = signup
      ? await supabase.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: window.location.origin + "/account" } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage(error.message);
    else if (signup && !data.session) setMessage("Check your email to confirm your account.");
  }

  async function reset() {
    if (!email) return setMessage("Type your email first.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/account" });
    setMessage(error ? error.message : "If that account exists, a reset link is on its way.");
  }

  return (
    <section className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-center font-display text-5xl">{signup ? "JOIN BUDUAA" : "WELCOME BACK"}</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        {signup && <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={input} />}
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={input} />
        <input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (8+ characters)" className={input} />
        <button disabled={busy} className="w-full rounded-full bg-blue py-4 font-bold text-white disabled:opacity-40">
          {busy ? "Please wait..." : signup ? "Sign up" : "Log in"}
        </button>
      </form>
      <p role="status" className="mt-4 text-center">{message}</p>
      <div className="mt-4 flex justify-between text-sm underline">
        <button onClick={() => { setSignup(!signup); setMessage(""); }}>{signup ? "I have an account" : "Create an account"}</button>
        {!signup && <button onClick={reset}>Forgot password?</button>}
      </div>
    </section>
  );
}