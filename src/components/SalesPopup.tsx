import { useEffect, useState } from "react";

const WHATSAPP_PHONE = "8801842659524";

type Plan = {
  title: string;
  icon: string;
  oldPrice: number;
  sitePrice: number;
  newPrice: number;
  highlights: string[];
  badge: string;
};

const PLANS: Plan[] = [
  {
    title: "Basic",
    icon: "⚡",
    oldPrice: 8999,
    sitePrice: 2999,
    newPrice: 2799,
    highlights: [
      "3 Page Website",
      "20 Non-Subscription Products",
      ".shop Domain (1 Year)",
      "BDIX Hosting (1 Month)",
      "Pro Business Logo",
    ],
    badge: "৳200 OFF",
  },
  {
    title: "Standard",
    icon: "💎",
    oldPrice: 16999,
    sitePrice: 7999,
    newPrice: 7499,
    highlights: [
      "5 Page Website",
      "25 Non-Subscription + 6 Subscription Tools",
      ".shop Domain (1 Year)",
      "BDIX / Cloud Hosting (2 Months)",
      "Canva Pro + CapCut Pro Free",
    ],
    badge: "৳500 OFF",
  },
];

const waLink = (plan: string, price: number) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    `Hi, I want to claim the ${plan} package at the special price of ৳${price}.`,
  )}`;

const STORAGE_KEY = "webhut_sales_popup_dismissed_v2";

export default function SalesPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    if (dismissed) return;
    const t = setTimeout(() => setOpen(true), 2800);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center bg-black/75 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-200"
      onClick={close}
    >
      <div
        className="relative w-full max-w-3xl max-h-[96vh] sm:max-h-[92vh] overflow-hidden sm:overflow-y-auto rounded-2xl bg-navy-deep border border-purple-brand/30 shadow-2xl shadow-purple-brand/20"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          ✕
        </button>

        {/* Header */}
        <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-purple-brand/30 via-purple-brand/10 to-transparent px-4 sm:px-6 pt-5 sm:pt-8 pb-3 sm:pb-5 text-center">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 sm:py-1 rounded-full bg-purple-brand/20 border border-purple-brand/40 text-[10px] sm:text-[11px] font-bold text-purple-brand uppercase tracking-wider mb-2 sm:mb-3">
            🎉 Exclusive Web Offer
          </div>
          <h2 className="font-display text-lg sm:text-3xl font-bold text-white leading-tight">
            Extra Discount on Webhut Packages
          </h2>
          <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-white/70 hidden sm:block">
            Save extra on our most popular Basic & Standard plans — only via this page.
          </p>
        </div>

        {/* Plans */}
        <div className="p-3 sm:p-6 grid grid-cols-2 gap-2 sm:gap-4">
          {PLANS.map((p) => {
            const save = p.sitePrice - p.newPrice;
            return (
              <div
                key={p.title}
                className="relative rounded-xl border border-white/10 bg-white/[0.03] hover:border-purple-brand/50 hover:bg-white/[0.06] transition-all p-2.5 sm:p-5 flex flex-col"
              >
                <span className="absolute -top-2 right-2 sm:right-4 text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-purple-brand text-white">
                  {p.badge}
                </span>

                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-navy-deep border border-purple-brand/40 grid place-items-center text-sm sm:text-xl shrink-0">
                    {p.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-base sm:text-xl text-white leading-none">{p.title}</h3>
                    <p className="text-[10px] sm:text-[11px] text-white/50 mt-0.5 sm:mt-1 hidden sm:block">Limited time offer</p>
                  </div>
                </div>

                <div className="mb-2 sm:mb-3">
                  <div className="flex items-end gap-1.5 sm:gap-2 flex-wrap">
                    <span className="text-[10px] sm:text-[11px] text-white/40 line-through">৳{p.sitePrice.toLocaleString()}</span>
                    <span className="text-lg sm:text-2xl font-display font-bold text-purple-brand leading-none">
                      ৳{p.newPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-emerald-400 font-semibold mt-1">
                    <span className="sm:hidden">Save ৳{save.toLocaleString()}</span>
                    <span className="hidden sm:inline">Save extra ৳{save.toLocaleString()} (site price ৳{p.sitePrice.toLocaleString()})</span>
                  </div>
                </div>

                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4 flex-1">
                  {p.highlights.slice(0, 3).map((h, i) => (
                    <li key={h} className={`flex items-start gap-1 sm:gap-1.5 text-[11px] sm:text-xs text-white/75 ${i >= 2 ? "hidden sm:flex" : ""}`}>
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                  {p.highlights.slice(3).map((h) => (
                    <li key={h} className="hidden sm:flex items-start gap-1.5 text-xs text-white/75">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(p.title, p.newPrice)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold py-1.5 sm:py-2.5 rounded-lg transition-colors text-[11px] sm:text-sm"
                >
                  <span className="sm:hidden">Claim on WhatsApp</span>
                  <span className="hidden sm:inline">Claim {p.title} on WhatsApp</span>
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[9px] sm:text-[11px] text-white/40 pb-2 sm:pb-5 px-4">
          * Discount valid only via this popup. Prices in BDT.
        </p>
      </div>
    </div>
  );
}
