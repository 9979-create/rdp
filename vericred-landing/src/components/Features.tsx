import { Shield, BarChart3, Users } from "lucide-react";

const features = [
  { icon: Shield, title: "Instant Verification", desc: "Upload or paste a cert URL. AI + issuer cross-checks in <2s." },
  { icon: BarChart3, title: "Trust Score (0-100)", desc: "Authenticity, employer recognition & graduate outcomes combined." },
  { icon: Users, title: "Public Credibility Profile", desc: "Coaches & students get a verifiable portfolio link to share anywhere." },
];

export default function Features() {
  return (
    <section className="py-16 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition">
            <f.icon className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-slate-600 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
