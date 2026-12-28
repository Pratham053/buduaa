import { useState } from "react";
import { Link } from "react-router";

const input = "w-full rounded-2xl border-2 border-ink px-4 py-3";

export function About() {
  return (
    <section className="max-w-2xl px-6 py-12">
      <h1 className="font-display text-6xl">ABOUT BUDUAA</h1>
      <p className="mt-6 text-xl">A new clothing label for people who like to stand out.</p>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="max-w-xl px-6 py-12">
      <h1 className="font-display text-6xl">SAY HI</h1>
      {sent ? (
        <p className="mt-6">This form is a demo, so your message wasn't sent.</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 space-y-4">
          <input required placeholder="Your name" className={input} />
          <input required type="email" placeholder="Email" className={input} />
          <textarea required rows="5" placeholder="Message" className={input} />
          <button className="rounded-full bg-blue px-8 py-4 font-bold text-white">Send</button>
        </form>
      )}
    </section>
  );
}

export function NotFound() {
  return (
    <section className="px-6 py-24 text-center">
      <h1 className="font-display text-8xl">404</h1>
      <p className="mt-4">This page doesn't exist.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-lime px-8 py-4 font-bold">Go home</Link>
    </section>
  );
}