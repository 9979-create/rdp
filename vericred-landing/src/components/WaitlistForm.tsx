"use client";
import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Replace with Formspree/Supabase/Resend endpoint later
    await new Promise(r => setTimeout(r, 800));
    setStatus("success");
    setEmail("");
  };

  return (
    <section id="waitlist" className="py-20 px-6 bg-slate-50 dark:bg-slate-900 text-center">
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-3">Join the Waitlist</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">First 500 users get lifetime free verification + verified coach badge.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:opacity-90 disabled:opacity-60"
          >
            {status === "loading" ? "Joining..." : "Join Waitlist"}
          </button>
        </form>
        {status === "success" && <p className="mt-3 text-green-600 font-medium">✓ You're in. Check your inbox.</p>}
        {status === "error" && <p className="mt-3 text-red-600 font-medium">✗ Something went wrong. Try again.</p>}
      </div>
    </section>
  );
}
