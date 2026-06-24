import { type Combo } from "@/lib/subscription-data";
import { useCombos } from "@/hooks/use-db-data";
import { Sparkles, Check, ArrowRight } from "lucide-react";

const WHATSAPP_PHONE = "8801842659524";

const accentMap = {
  purple: {
    border: "border-purple-brand/40 hover:border-purple-brand",
    glow: "shadow-purple-brand/20",
    badge: "bg-purple-brand text-white shadow-purple-brand/30",
    price: "text-purple-brand",
    btn: "bg-purple-brand hover:bg-purple-glow",
  },
  amber: {
    border: "border-amber-400/40 hover:border-amber-400",
    glow: "shadow-amber-400/20",
    badge: "bg-amber-400 text-navy-deep shadow-amber-400/30",
    price: "text-amber-300",
    btn: "bg-amber-500 hover:bg-amber-400 text-navy-deep",
  },
  emerald: {
    border: "border-emerald-400/40 hover:border-emerald-400",
    glow: "shadow-emerald-400/20",
    badge: "bg-emerald-400 text-navy-deep shadow-emerald-400/30",
    price: "text-emerald-400",
    btn: "bg-emerald-500 hover:bg-emerald-400 text-navy-deep",
  },
  sky: {
    border: "border-sky-400/40 hover:border-sky-400",
    glow: "shadow-sky-400/20",
    badge: "bg-sky-400 text-white shadow-sky-400/30",
    price: "text-sky-300",
    btn: "bg-sky-500 hover:bg-sky-400 text-white",
  },
} as const;

function comboWaLink(combo: Combo) {
  const text = `হ্যালো, আমি "${combo.name}" কম্বোটি কিনতে আগ্রহী।\nপ্রোডাক্টস: ${combo.items.join(", ")}`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

export default function CombosSection() {
  const combos = useCombos();
  return (
    <section id="combos" className="relative py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-navy via-navy-deep to-navy">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="font-bengali inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-bold text-amber-300 uppercase tracking-wider mb-5">
            <Sparkles className="w-4 h-4" />
            স্পেশাল কম্বো অফার
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
            একসাথে কিনুন, <span className="bg-gradient-to-r from-purple-glow to-pink-400 bg-clip-text text-transparent">বেশি সাশ্রয়</span> করুন
          </h2>
          <p className="font-bengali mt-4 text-white/70 text-base sm:text-lg">
            আপনার প্রয়োজনের জন্য কিউরেটেড টুল বান্ডেল — প্রতিটি কম্বোতে আছে নির্বাচিত প্রিমিয়াম প্রোডাক্ট, একসাথে ৩০-৪০% পর্যন্ত ডিসকাউন্টে।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {combos.map((c: Combo) => {
            const a = accentMap[c.accent];
            return (
              <div
                key={c.id}
                className={`relative rounded-3xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border ${a.border} ${a.glow} shadow-2xl p-6 pt-7 flex flex-col transition-all hover:-translate-y-1 hover:shadow-2xl`}
              >
                {c.badge && (
                  <div className={`font-bengali self-start inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg ${a.badge}`}>
                    {c.badge}
                  </div>
                )}

                <h3 className="font-display text-2xl font-bold text-white mt-4">{c.name}</h3>
                <p className="font-bengali text-sm text-white/65 mt-1.5 leading-relaxed">{c.tagline}</p>
                <div className="text-[11px] text-white/40 mt-1.5 italic">For: {c.audience}</div>

                <div className="my-5 h-px bg-white/10" />

                <div className="font-bengali text-[11px] uppercase tracking-wider text-white/50 font-semibold mb-3">
                  যা যা পাচ্ছেন
                </div>
                <ul className="space-y-2 mb-5 flex-1">
                  {c.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${a.price}`} strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl bg-navy-deep/60 border border-white/10 p-4 mb-4">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="font-bengali text-[11px] text-white/50">আলাদা কিনলে</span>
                    <span className="text-sm text-white/40 line-through">{c.originalPrice}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bengali text-[11px] text-white/50">কম্বো প্রাইস</span>
                    <span className={`text-3xl font-display font-bold ${a.price}`}>{c.comboPrice}</span>
                  </div>
                  <div className={`font-bengali mt-2 text-[11px] font-semibold ${a.price}`}>✓ {c.savings}</div>
                </div>

                <a
                  href={comboWaLink(c)}
                  target="_blank"
                  rel="noreferrer"
                  className={`font-bengali inline-flex items-center justify-center gap-2 ${a.btn} font-semibold py-3 rounded-xl transition-colors`}
                >
                  এই কম্বোটি অর্ডার করুন
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="font-bengali text-sm text-white/60 mb-3">
            আপনার নিজের কাস্টম কম্বো তৈরি করতে চান? আমাদের সাথে কথা বলুন।
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("হ্যালো, আমি একটি কাস্টম কম্বো তৈরি করতে চাই।")}`}
            target="_blank"
            rel="noreferrer"
            className="font-bengali inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            কাস্টম কম্বো রিকোয়েস্ট করুন →
          </a>
        </div>
      </div>
    </section>
  );
}

