import { Search, ShieldCheck, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative py-24 px-6 text-center bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
          <ShieldCheck className="w-4 h-4" /> Live Verification Engine
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          Verify Any Digital Certificate.<br />
          <span className="text-blue-600">See Its Real Value.</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl mx-auto">
          The trust layer for coaches, mentors, and students. Stop guessing. Start verifying.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#waitlist" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition">
            Get Early Access
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium transition">
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
