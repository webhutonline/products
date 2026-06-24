import { useEffect, useMemo, useState } from "react";
import {
  SUBSCRIPTION_PRODUCTS,
  DURATIONS,
  type Duration,
  type SubProduct,
} from "@/lib/subscription-data";
import { NON_SUB_PRODUCTS } from "@/lib/non-sub-data";
import { useSubProducts, useNonSubProducts } from "@/hooks/use-db-data";
import SalesPopup from "@/components/SalesPopup";
import LiveChat from "@/components/LiveChatSPA";
import PackagesExplained from "@/components/PackagesExplained";
import CombosSection from "@/components/CombosSection";
import GlassIntro from "@/components/GlassIntro";
import TypingText from "@/components/TypingText";
import { motion } from "framer-motion";

const WHATSAPP_PHONE = "8801842659524";

const TOTAL_TOOLS = SUBSCRIPTION_PRODUCTS.length + NON_SUB_PRODUCTS.length;

const waLink = (productName: string) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`Hi, I want to buy bulk ${productName}`)}`;

/* ---------- Search Bar with Suggestions ---------- */
function SearchBar({
  value,
  onChange,
  placeholder = "Search products...",
  suggestions = [],
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  suggestions?: { name: string; category: string }[];
}) {
  const [focused, setFocused] = useState(false);
  const q = value.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!q) return [];
    return suggestions
      .filter((s) => s.name.toLowerCase().includes(q))
      .slice(0, 8);
  }, [q, suggestions]);

  const showDropdown = focused && matches.length > 0;

  // Rotating typing placeholder of real product names
  const names = useMemo(() => suggestions.map((s) => s.name).filter(Boolean), [suggestions]);
  const [typed, setTyped] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState<"type" | "hold" | "erase">("type");
  const isIdle = !focused && !value;

  useEffect(() => {
    if (!isIdle || names.length === 0) return;
    const word = names[wordIdx % names.length];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "type") {
      if (typed.length < word.length) {
        t = setTimeout(() => setTyped(word.slice(0, typed.length + 1)), 70);
      } else {
        t = setTimeout(() => setPhase("hold"), 900);
      }
    } else if (phase === "hold") {
      t = setTimeout(() => setPhase("erase"), 600);
    } else {
      if (typed.length > 0) {
        t = setTimeout(() => setTyped(word.slice(0, typed.length - 1)), 35);
      } else {
        t = setTimeout(() => {
          setWordIdx((i) => (i + 1) % names.length);
          setPhase("type");
        }, 200);
      }
    }
    return () => clearTimeout(t);
  }, [typed, phase, wordIdx, names, isIdle]);

  const dynamicPlaceholder = isIdle && names.length > 0 ? `Search ${typed}|` : placeholder;

  return (
    <div className="relative w-full">
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        placeholder={dynamicPlaceholder}
        className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-purple-brand transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 grid place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground text-xs"
        >
          ✕
        </button>
      )}

      {showDropdown && (
        <div className="absolute z-30 left-0 right-0 mt-2 rounded-xl bg-card border border-border shadow-xl overflow-hidden animate-fade-in">
          {matches.map((m) => (
            <button
              key={m.name}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(m.name);
              }}
              className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-accent transition-colors border-b border-border last:border-0"
            >
              <span className="font-medium text-foreground truncate">{m.name}</span>
              <span className="text-[10px] text-muted-foreground shrink-0">{m.category}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const CATEGORY_COLORS: Record<string, string> = {
  "SEO Tools": "bg-blue-100 text-blue-700",
  "AI Tools": "bg-purple-100 text-purple-700",
  "Streaming Tools": "bg-pink-100 text-pink-700",
  "Design Tools": "bg-orange-100 text-orange-700",
  "VPN & Security": "bg-emerald-100 text-emerald-700",
  "Education": "bg-amber-100 text-amber-700",
  "Social Media": "bg-sky-100 text-sky-700",
  "E-commerce": "bg-rose-100 text-rose-700",
  "Productivity": "bg-indigo-100 text-indigo-700",
  "Cloud Storage": "bg-cyan-100 text-cyan-700",
  "Email Marketing": "bg-fuchsia-100 text-fuchsia-700",
};

const catBadge = (c: string) =>
  CATEGORY_COLORS[c] ?? "bg-slate-100 text-slate-700";

/* ---------- Nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#home", label: "Home" },
    { href: "#subscription", label: "Subscription Tools" },
    { href: "#non-subscription", label: "Non-Subscription Tools" },
    { href: "#combos", label: "Combos" },
    { href: "#packages", label: "Packages" },
    { href: "https://webhutonline.com/contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-[#0a1628]/95 backdrop-blur-xl border-b border-cyan-400/10 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.6)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <img src="/webhut-logo.png" alt="Webhut Online" className="h-7 sm:h-8 w-auto object-contain" />
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_PHONE}`}
            className="hidden sm:inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Buy Bulk via WhatsApp
          </a>
          <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden absolute left-0 right-0 top-full border-t border-white/10 backdrop-blur-2xl backdrop-saturate-150 bg-[#0a1628]/95 px-4 py-3 flex flex-col gap-2 shadow-2xl shadow-black/50">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-white/80 hover:text-white py-2">{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.2-.8.9-.9 1.1-.3.2-.5.1c-1.5-.7-2.4-1.3-3.4-3-.3-.5.3-.4.7-1.3.1-.2 0-.3 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3 2.1 3.2 5 4.4c1.8.8 2.5.9 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.3-1.4c1.4.7 2.9 1.1 4.7 1.1 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
    </svg>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="home" className="hero-bg relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-60" />
      {/* animated glow orbs */}
      <motion.div
        aria-hidden
        className="absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-purple-brand/30 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] rounded-full bg-pink-500/20 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 mb-6 backdrop-blur"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {TOTAL_TOOLS}+ tools available · Bulk pricing
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-[28px] xs:text-3xl sm:text-6xl lg:text-7xl text-white max-w-4xl mx-auto leading-[1.1]"
        >
          <span className="whitespace-nowrap">
            Premium{" "}
            <TypingText
              words={["SEO", "AI", "Design", "Digital", "Tools"]}
              className="bg-gradient-to-r from-purple-glow to-pink-400 bg-clip-text text-transparent"
            />
          </span>
          <br />
          at Wholesale Prices
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-base sm:text-lg text-white/70 max-w-2xl mx-auto"
        >
          Access {TOTAL_TOOLS}+ subscription & non-subscription tools — SEO, AI, Streaming, Design & more
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a href="#subscription" className="px-6 py-3.5 rounded-xl bg-purple-brand hover:bg-purple-glow text-white font-semibold transition-all hover:scale-105 shadow-lg shadow-purple-brand/30">
            Browse Subscription Tools
          </a>
          <a href="#non-subscription" className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/15 transition-all hover:scale-105 backdrop-blur">
            Browse Non-Subscription Tools
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-6 flex justify-center"
        >
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById("how-it-works");
              if (!el) return;
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              el.classList.remove("hiw-pulse");
              void el.offsetWidth;
              el.classList.add("hiw-pulse");
              setTimeout(() => el.classList.remove("hiw-pulse"), 2400);
            }}
            className="group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400/15 to-pink-400/15 hover:from-amber-400/25 hover:to-pink-400/25 border border-amber-300/30 text-amber-100 hover:text-white text-[12px] sm:text-sm font-semibold backdrop-blur transition-all shadow-lg shadow-amber-500/10 whitespace-nowrap max-w-full"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
            <span className="whitespace-nowrap">ব্যবসার প্রফিট জানুন — কিভাবে কাজ করে?</span>
            <motion.span
              aria-hidden
              className="inline-block"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Product Card ---------- */
function ProductPhoto({ path, name }: { path?: string | null; name: string }) {
  const [url, setUrl] = useState<string>("");
  useEffect(() => {
    if (!path) { setUrl(""); return; }
    if (path.startsWith("http")) { setUrl(path); return; }
    let cancelled = false;
    import("@/integrations/supabase/client").then(({ supabase }) =>
      supabase.storage.from("product-photos").createSignedUrl(path, 3600).then(({ data }) => {
        if (!cancelled) setUrl(data?.signedUrl ?? "");
      }),
    );
    return () => { cancelled = true; };
  }, [path]);
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <div className="aspect-[5/3] rounded-xl bg-white grid place-items-center mb-3 sm:mb-4 overflow-hidden p-3 sm:p-4">
      {url ? (
        <img src={url} alt={name} loading="lazy" className="w-full h-full object-contain object-center" />
      ) : (
        <span className="font-display text-3xl sm:text-4xl font-bold text-slate-400">{initial}</span>
      )}
    </div>
  );
}

function ProductCard({
  name,
  category,
  meta,
  description,
  price = "$0",
  photoUrl,
  inStock = true,
}: {
  name: string;
  category: string;
  meta?: string;
  description?: string;
  price?: string;
  photoUrl?: string | null;
  inStock?: boolean;
}) {
  return (
    <div className={`card-lift bg-card rounded-2xl border border-border p-3 sm:p-5 flex flex-col relative ${!inStock ? "opacity-90" : ""}`}>
      {!inStock && (
        <span className="absolute top-2 right-2 z-10 text-[10px] font-bold px-2 py-1 rounded-full bg-red-500 text-white shadow">
          Out of Stock
        </span>
      )}
      <ProductPhoto path={photoUrl} name={name} />

      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-sm sm:text-base text-foreground leading-tight line-clamp-2">{name}</h3>
      </div>
      <span className={`inline-flex self-start text-[10px] font-medium px-2 py-0.5 rounded-full ${catBadge(category)}`}>
        {category || "General"}
      </span>
      {meta && <p className="mt-2 text-[11px] sm:text-xs text-muted-foreground">{meta}</p>}
      {description && <p className="mt-2 text-[11px] sm:text-xs text-muted-foreground line-clamp-2">{description}</p>}
      <div className="mt-3 space-y-1.5">
        <div className="text-[10px] sm:text-[11px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-md leading-tight">
          Reseller: Personal 60% · Shared 80%
        </div>
        <div className="text-2xl sm:text-3xl font-display font-bold text-purple-brand">{price}</div>
        <p className="text-[10px] sm:text-[11px] italic text-muted-foreground">Retail reference only</p>
      </div>
      <div className="mt-3 inline-flex self-start items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-warn bg-warn/10 px-2 py-1 rounded-md">
        ⚠ Bulk Only
      </div>
      {inStock ? (
        <a
          href={waLink(name)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 sm:mt-4 inline-flex items-center justify-center gap-1.5 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-xs sm:text-sm py-2.5 rounded-xl transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span className="whitespace-nowrap">Buy on WhatsApp</span>
        </a>
      ) : (
        <button
          disabled
          className="mt-3 sm:mt-4 inline-flex items-center justify-center gap-1.5 bg-muted text-muted-foreground font-semibold text-xs sm:text-sm py-2.5 rounded-xl cursor-not-allowed"
        >
          Out of Stock
        </button>
      )}
    </div>
  );
}

/* ---------- Filter Pills ---------- */
function Pills({ items, active, onChange }: { items: string[]; active: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2 w-full">
      {items.map((c) => (
        <button
          key={c}
          title={c}
          onClick={() => onChange(c)}
          className={`flex-1 min-w-[6.5rem] sm:min-w-[7.5rem] px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border text-center truncate ${
            active === c
              ? "bg-purple-brand text-white border-purple-brand"
              : "bg-card text-muted-foreground border-border hover:border-purple-brand/40 hover:text-foreground"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

/* ---------- Subscription Section ---------- */
function SubscriptionSection() {
  const products = useSubProducts();
  const [cat, setCat] = useState<string>("All");
  const [duration, setDuration] = useState<Duration>("Monthly");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products],
  );

  const groupedByCat = useMemo(() => {
    const q = query.trim().toLowerCase();
    let filtered = cat === "All" ? products : products.filter((p) => p.category === cat);
    if (q) filtered = filtered.filter((p) => p.name.toLowerCase().includes(q));
    const m = new Map<string, typeof products>();
    filtered.forEach((p) => {
      if (!m.has(p.category)) m.set(p.category, []);
      m.get(p.category)!.push(p);
    });
    return Array.from(m.entries());
  }, [cat, query, products]);

  const getCount = (c: string) => counts[c] ?? 4;
  const showMore = (c: string, total: number) =>
    setCounts((p) => ({ ...p, [c]: Math.min((p[c] ?? 4) + 4, total) }));

  return (
    <div className="space-y-8">
      <div className="max-w-xl mx-auto w-full">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search subscription tools (e.g. ChatGPT, Netflix)..."
          suggestions={products.map((p) => ({ name: p.name, category: p.category }))}
        />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:justify-between">
        <Pills items={categories} active={cat} onChange={setCat} />
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Duration:</span>
          <div className="flex gap-1 bg-secondary p-1 rounded-lg">
            {DURATIONS.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${
                  duration === d ? "bg-card text-purple-brand shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {groupedByCat.length === 0 && (
        <p className="text-center py-12 text-muted-foreground">No tools match "{query}".</p>
      )}

      {groupedByCat.map(([c, items]) => {
        const visible = items.slice(0, getCount(c));
        return (
          <div key={c} className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-bold text-foreground">{c}</h3>
              <span className="text-sm text-muted-foreground">{items.length} tools</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {visible.map((p) => (
                <ProductCard key={p.name} name={p.name} category={p.category} meta={`${duration} Plan`} photoUrl={p.photo_url} inStock={p.in_stock ?? true} />
              ))}

            </div>
            {visible.length < items.length && (
              <div className="text-center">
                <button
                  onClick={() => showMore(c, items.length)}
                  className="px-6 py-2.5 rounded-xl border border-border bg-card text-foreground font-semibold hover:border-purple-brand hover:text-purple-brand transition-colors"
                >
                  Show More
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Non-Subscription Section ---------- */
function NonSubSection() {
  const products = useNonSubProducts();
  const [cat, setCat] = useState("All");
  const [count, setCount] = useState(16);
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((r) => r.category)))],
    [products],
  );
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = cat === "All" ? products : products.filter((r) => r.category === cat);
    if (q) list = list.filter((r) => r.name.toLowerCase().includes(q));
    return list;
  }, [cat, query, products]);
  const visible = filtered.slice(0, count);

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-accent border border-purple-brand/20 px-4 py-3 text-sm text-accent-foreground">
        {products.length}+ non-subscription products available — one-time purchase, lifetime access.
      </div>

      <div className="max-w-xl mx-auto w-full">
        <SearchBar
          value={query}
          onChange={(v) => { setQuery(v); setCount(16); }}
          placeholder="Search non-subscription products..."
          suggestions={products.map((p) => ({ name: p.name, category: p.category }))}
        />
      </div>

      <Pills items={categories} active={cat} onChange={(v) => { setCat(v); setCount(16); }} />

      {visible.length === 0 ? (
        <p className="text-center py-12 text-muted-foreground">No products found{query && ` for "${query}"`}.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {visible.map((r, i) => (
              <ProductCard
                key={`${r.name}-${i}`}
                name={r.name}
                category={r.category}
                meta={`Validity: ${r.validity}`}
                photoUrl={(r as { photo_url?: string | null }).photo_url}
                inStock={(r as { in_stock?: boolean }).in_stock ?? true}
              />
            ))}
          </div>
          {visible.length < filtered.length && (
            <div className="text-center pt-4">
              <button
                onClick={() => setCount((c) => c + 16)}
                className="px-6 py-2.5 rounded-xl border border-border bg-card text-foreground font-semibold hover:border-purple-brand hover:text-purple-brand transition-colors"
              >
                Show More ({filtered.length - visible.length} left)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}


/* ---------- Pricing CTA ---------- */
function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-deep via-navy to-purple-brand p-8 sm:p-14 text-center">
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="relative">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white max-w-3xl mx-auto leading-tight">
              Want to Start Your Own Tool Reselling Business?
            </h2>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">
              We offer bulk packages, white-label solutions & reseller programs.
            </p>
            <a
              href="https://webhutonline.com/pricing"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-white text-navy-deep font-semibold px-7 py-3.5 rounded-xl hover:bg-white/90 transition-colors"
            >
              View Business Pricing →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer id="contact" className="bg-navy-deep text-white/70 pt-16 pb-8 px-4 sm:px-6 border-t border-white/5">
      {/* SEO intro */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-brand to-purple-glow grid place-items-center text-white font-bold">W</div>
              <span className="font-display font-bold text-xl text-white">Webhut Online</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Webhut Online is Bangladesh's trusted marketplace for premium digital tools — SEO software, AI assistants, streaming subscriptions, design suites, VPN, productivity & e-commerce tools at wholesale prices. We also offer complete website development, e-commerce store setup, domain & hosting, logo design and digital marketing services for ambitious brands across Bangladesh.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://www.facebook.com/webhutonline/" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 hover:bg-purple-brand/30 text-white/80 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>
              </a>
              <a href="https://www.instagram.com/webhut_bd/" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 hover:bg-purple-brand/30 text-white/80 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
              </a>
              <a href="https://www.youtube.com/@webhutonline" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 hover:bg-purple-brand/30 text-white/80 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7s-.2-1.6-.9-2.3c-.8-.9-1.7-.9-2.2-1C16.7 3.5 12 3.5 12 3.5s-4.7 0-7.9.2c-.4 0-1.3.1-2.2 1C1.2 5.4 1 7 1 7S.8 8.9.8 10.8v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.2 7.6.2s4.7 0 7.9-.2c.4 0 1.3-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.7 14.6V8.4l6.2 3.1-6.2 3.1z"/></svg>
              </a>
              <a href={`https://wa.me/${WHATSAPP_PHONE}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-9 h-9 grid place-items-center rounded-lg bg-white/5 hover:bg-whatsapp text-white/80 hover:text-white transition-colors">
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#subscription" className="hover:text-purple-brand transition-colors">Subscription Tools (SEO, AI, Streaming)</a></li>
              <li><a href="#non-subscription" className="hover:text-purple-brand transition-colors">Non-Subscription Digital Products</a></li>
              <li><a href="https://webhutonline.com/services" target="_blank" rel="noreferrer" className="hover:text-purple-brand transition-colors">Website Development</a></li>
              <li><a href="https://webhutonline.com/services" target="_blank" rel="noreferrer" className="hover:text-purple-brand transition-colors">E-commerce Store Setup</a></li>
              <li><a href="https://webhutonline.com/services" target="_blank" rel="noreferrer" className="hover:text-purple-brand transition-colors">Digital Marketing & SEO</a></li>
              <li><a href="https://webhutonline.com/services" target="_blank" rel="noreferrer" className="hover:text-purple-brand transition-colors">Domain & Hosting</a></li>
              <li><a href="https://webhutonline.com/services" target="_blank" rel="noreferrer" className="hover:text-purple-brand transition-colors">Logo & Branding Design</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Popular Tools</h4>
            <ul className="space-y-2 text-sm">
              {[
                "ChatGPT Plus",
                "Canva Pro",
                "Netflix Premium",
                "Adobe Creative Cloud",
                "SEMrush & Ahrefs SEO Tools",
                "Shopify Themes & WP Plugins",
                "Reseller & Bulk Packages",
              ].map((name) => {
                const labels: Record<string, string> = {
                  "ChatGPT Plus": "Buy ChatGPT Plus in Bangladesh",
                  "Canva Pro": "Canva Pro Subscription BD",
                  "Netflix Premium": "Netflix Premium at Cheap Price",
                  "Adobe Creative Cloud": "Adobe Creative Cloud Wholesale",
                  "SEMrush & Ahrefs SEO Tools": "SEMrush & Ahrefs SEO Tools",
                  "Shopify Themes & WP Plugins": "Shopify Themes & WP Plugins",
                  "Reseller & Bulk Packages": "Reseller & Bulk Packages",
                };
                const href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                  `হ্যালো, আমি ${name} প্রোডাক্টটি রিসেল করতে আগ্রহী।`,
                )}`;
                return (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noreferrer" className="hover:text-purple-brand transition-colors">
                      {labels[name]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Contact strip */}
        <div className="mt-10 grid sm:grid-cols-3 gap-4 rounded-2xl bg-white/[0.03] border border-white/10 p-5">
          <a href={`tel:+${WHATSAPP_PHONE}`} className="flex items-start gap-3 hover:text-white">
            <div className="w-9 h-9 rounded-lg bg-purple-brand/20 text-purple-brand grid place-items-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>
            </div>
            <div className="text-sm">
              <div className="text-white/50 text-xs">Call us</div>
              <div className="text-white font-semibold">+880 1842-659524</div>
            </div>
          </a>
          <a href="mailto:info@webhutonline.com" className="flex items-start gap-3 hover:text-white">
            <div className="w-9 h-9 rounded-lg bg-purple-brand/20 text-purple-brand grid place-items-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
            </div>
            <div className="text-sm">
              <div className="text-white/50 text-xs">Email</div>
              <div className="text-white font-semibold">info@webhutonline.com</div>
            </div>
          </a>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-brand/20 text-purple-brand grid place-items-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div className="text-sm">
              <div className="text-white/50 text-xs">Office</div>
              <div className="text-white font-semibold leading-tight">R H Home Centre, 74/B/1, Green Road, Dhaka 1215, Bangladesh</div>
            </div>
          </div>
        </div>

        {/* SEO long-tail keywords */}
        <div className="mt-8 text-xs text-white/40 leading-relaxed">
          <strong className="text-white/60">Keywords:</strong> buy subscription tools Bangladesh, ChatGPT Plus BD price, Canva Pro Bangladesh, Netflix premium BD, cheap SEO tools, group buy SEO, bulk digital products, reseller program Bangladesh, Shopify theme Bangladesh, WordPress plugin license, website development Dhaka, e-commerce setup Bangladesh, digital marketing agency Dhaka, .shop domain Bangladesh, BDIX hosting, premium tools wholesale.
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-white/50">
        <div>© {new Date().getFullYear()} Webhut Online. All rights reserved. A digital agency & tools marketplace based in Dhaka, Bangladesh.</div>
        <div className="flex gap-4">
          <a href="https://webhutonline.com/privacy" target="_blank" rel="noreferrer" className="hover:text-white">Privacy Policy</a>
          <a href="https://webhutonline.com/terms" target="_blank" rel="noreferrer" className="hover:text-white">Terms</a>
          <a href="https://webhutonline.com/refund" target="_blank" rel="noreferrer" className="hover:text-white">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */
export default function WebhutLanding() {
  const [tab, setTab] = useState<"sub" | "nonsub">("sub");

  useEffect(() => {
    const scrollToSection = (id: string) => {
      const targetTab = id === "non-subscription" ? "nonsub" : "sub";
      setTab(targetTab);
      // Wait for tab content to render, then scroll
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      });
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (href === "#subscription" || href === "#non-subscription") {
        e.preventDefault();
        const id = href.slice(1);
        scrollToSection(id);
        history.replaceState(null, "", `#${id}`);
      }
    };

    document.addEventListener("click", onClick);

    // Handle initial hash on mount
    const initial = window.location.hash.slice(1);
    if (initial === "subscription" || initial === "non-subscription") {
      scrollToSection(initial);
    }

    return () => document.removeEventListener("click", onClick);
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <GlassIntro />
      <SalesPopup />
      <Nav />
      <Hero />

      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-secondary p-1.5 rounded-2xl gap-1 w-full max-w-xl">
              <button
                onClick={() => setTab("sub")}
                className={`flex-1 px-2 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-[12px] sm:text-base whitespace-nowrap transition-all ${
                  tab === "sub" ? "bg-card text-purple-brand shadow-md" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Subscription Tools
              </button>
              <button
                onClick={() => setTab("nonsub")}
                className={`flex-1 px-2 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-[12px] sm:text-base whitespace-nowrap transition-all ${
                  tab === "nonsub" ? "bg-card text-purple-brand shadow-md" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Non-Subscription Tools
              </button>
            </div>
          </div>

          <div id={tab === "sub" ? "subscription" : "non-subscription"}>
            {tab === "sub" ? <SubscriptionSection /> : <NonSubSection />}
          </div>

          <div id={tab === "sub" ? "non-subscription" : "subscription"} className="sr-only" />
        </div>
      </section>

      <CombosSection />
      <div id="how-it-works" className="scroll-mt-20 transition-shadow duration-700 rounded-3xl">
        <PackagesExplained />
      </div>
      <PricingSection />
      <Footer />
      <LiveChat />
    </div>
  );
}
