import { useState } from "react";
import { Navigate } from "react-router";
import { supabase } from "../supabase";
import Orders from "./Orders";

export default function Account({ session }) {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  if (session === undefined) return <p className="p-10">Loading...</p>;
  if (!session) return <Navigate to="/login" replace />;

  async function update(e) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? error.message : "Password updated.");
    if (!error) setPassword("");
  }

  return (
    <section className="mx-auto max-w-md px-6 py-16">
      <h1 className="font-display text-5xl">HEY {session.user.user_metadata.name || "THERE"}</h1>
      <p className="mt-2">{session.user.email}</p>
      <form onSubmit={update} className="mt-8 flex gap-3">
        <input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" className="min-w-0 flex-1 rounded-full border-2 border-ink px-4" />
        <button className="rounded-full bg-lime px-5 py-3 font-bold">Update</button>
      </form>
      <p role="status" className="mt-3">{message}</p>
      <Orders />
      <button onClick={() => supabase.auth.signOut()} className="mt-8 rounded-full border-2 border-ink px-6 py-3 font-bold">Log out</button>
    </section>
  );
}   