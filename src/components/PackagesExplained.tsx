import {
  Package,
  RefreshCw,
  Globe,
  Gift,
  Rocket,
  Briefcase,
  Sparkles,
  Pin,
  Wallet,
  MessageCircle,
  Flame,
  type LucideIcon,
} from "lucide-react";

const WHATSAPP_PHONE = "8801842659524";

const waLink = (plan: string) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    `হ্যালো, আমি ${plan} প্যাকেজটি নিতে আগ্রহী।`,
  )}`;

export default function PackagesExplained() {
  return (
    <section
      id="packages"
      className="relative py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-navy-deep via-navy to-navy-deep"
    >
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="font-bengali inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-brand/20 border border-purple-brand/30 text-xs font-semibold text-purple-brand uppercase tracking-wider mb-4">
            কিভাবে কাজ করে
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
            একবার কিনুন, প্রতি মাসে আপডেট পান
          </h2>
          <p className="font-bengali mt-4 text-white/70 text-base sm:text-lg">
            আমাদের বেসিক ও স্ট্যান্ডার্ড প্যাকেজ এমনভাবে তৈরি, যাতে আপনাকে আর মাসিক ফি নিয়ে চিন্তা করতে না হয় — এবং স্ট্যান্ডার্ড ক্রেতারা নিজেদের রিসেলিং ব্যবসা শুরু করতে পারেন{" "}
            <span className="text-purple-brand font-semibold">৮০% পর্যন্ত লাভ ভাগাভাগি</span> এর সুযোগ নিয়ে।
          </p>
        </div>

        {/* Two cards */}
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Basic */}
          <div className="relative rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 p-7 sm:p-8 hover:border-emerald-400/40 transition-all flex flex-col">
            <div className="font-bengali absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-navy-deep text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
              <Pin className="w-3 h-3" />
              কোনো মাসিক ফি নেই
            </div>

            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="font-display text-3xl font-bold text-white">বেসিক প্যাকেজ</h3>
                <p className="font-bengali text-sm text-white/60 mt-1">নতুন বিক্রেতাদের জন্য যারা একটি নির্দিষ্ট ক্যাটালগ চান</p>
              </div>
              <div className="text-right">
                <div className="text-xs text-white/40 line-through">৳২,৯৯৯</div>
                <div className="text-3xl font-display font-bold text-purple-brand leading-none">৳২,৭৯৯</div>
              </div>
            </div>

            <div className="space-y-3 mb-5">
              <Benefit Icon={Package} title="২০টি নন-সাবস্ক্রিপশন প্রোডাক্ট" desc="লাইফটাইম অ্যাক্সেস — এগুলোর জন্য কখনোই পুনরাবৃত্তি পেমেন্ট নেই।" />
              <Benefit Icon={RefreshCw} title="প্রতি মাসে ইমেইলে অটো আপডেট" desc="প্রতিটি প্রোডাক্টের আপডেটেড ভার্সন স্বয়ংক্রিয়ভাবে আপনার ইনবক্সে পৌঁছে যাবে।" />
              <Benefit Icon={Globe} title="৩-পেজ ওয়েবসাইট + .shop ডোমেইন" desc="১ বছরের ডোমেইন, ১ মাস BDIX হোস্টিং এবং প্রো বিজনেস লোগো অন্তর্ভুক্ত।" />
              <Benefit Icon={Gift} title="প্রতি মাসে ২+ নতুন প্রোডাক্ট ফ্রি" desc="আমরা প্রতি মাসেই আপনার ক্যাটালগে নতুন প্রোডাক্ট যোগ করে দেই।" />
            </div>

            {/* Zero monthly charge callout — mirrors Standard's structure */}
            <div className="font-bengali rounded-2xl bg-emerald-400/10 border border-emerald-400/30 p-4 mb-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-400/20 grid place-items-center shrink-0">
                  <Pin className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-emerald-300">প্রতি মাসে ৳০ — কোনো সার্ভিস চার্জ নেই</div>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">
                    একবারই পেমেন্ট, এরপর কোনো মাসিক চার্জ নেই। আপনার ক্যাটালগ চিরকালের জন্য আপনারই — মাসে মাসে নতুন প্রোডাক্ট ও আপডেট ফ্রি পাবেন।
                  </p>
                </div>
              </div>
            </div>

            {/* Resale profit visual — mirrors Standard's profit split box */}
            <div className="rounded-2xl bg-navy-deep/60 border border-emerald-400/30 p-4 mb-5">
              <div className="font-bengali flex items-center gap-2 text-[11px] uppercase tracking-wider text-emerald-300 font-bold mb-3">
                <Wallet className="w-3.5 h-3.5" />
                রিসেল করলে আপনার লাভ
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div className="rounded-xl bg-gradient-to-br from-emerald-400/20 to-emerald-500/10 border border-emerald-400/40 p-3 text-center">
                  <div className="text-3xl font-display font-bold text-emerald-300">১০০%</div>
                  <div className="font-bengali text-[10px] text-white/70 uppercase tracking-wide mt-1">পুরো লাভ আপনার</div>
                  <div className="font-bengali inline-flex items-center gap-1 text-[10px] text-emerald-300/80 mt-0.5">
                    <Flame className="w-3 h-3" /> কোনো শেয়ার নেই
                  </div>
                </div>
              </div>
              <p className="font-bengali text-[11px] text-white/60 mt-3 leading-relaxed">
                নন-সাবস্ক্রিপশন প্রোডাক্ট যত খুশি রিসেল করুন — প্রতিটি বিক্রির <span className="text-emerald-300 font-semibold">১০০% আপনার পকেটে।</span>
              </p>
            </div>

            <a
              href={waLink("Basic")}
              target="_blank"
              rel="noreferrer"
              className="font-bengali mt-auto block text-center w-full bg-white/10 hover:bg-white/15 text-white font-semibold py-3 rounded-xl border border-white/15 transition-colors"
            >
              বেসিক প্যাকেজ নিন →
            </a>
          </div>

          {/* Standard */}
          <div className="relative rounded-3xl bg-gradient-to-br from-purple-brand/20 to-purple-glow/10 border-2 border-purple-brand/50 p-7 sm:p-8 hover:border-purple-brand transition-all shadow-2xl shadow-purple-brand/20 flex flex-col">
            <div className="font-bengali absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-navy-deep text-[10px] font-bold uppercase tracking-wider">
              <Flame className="w-3 h-3" />
              রিসেলার আয়ের সুযোগ
            </div>

            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="font-display text-3xl font-bold text-white">স্ট্যান্ডার্ড প্যাকেজ</h3>
                <p className="font-bengali text-sm text-white/60 mt-1">নিজের সাবস্ক্রিপশন রিসেলিং ব্যবসা শুরু করুন</p>
              </div>
              <div className="text-right">
                <div className="text-xs text-white/40 line-through">৳৭,৯৯৯</div>
                <div className="text-3xl font-display font-bold text-purple-brand leading-none">৳৭,৪৯৯</div>
              </div>
            </div>

            <div className="space-y-3 mb-5">
              <Benefit Icon={Rocket} title="২৫টি সাবস্ক্রিপশন টুল অ্যাক্সেস" desc="নিজের ব্যবসার ব্যবহারের জন্য প্রিমিয়াম টুলস্ তাৎক্ষণিকভাবে পান।" />
              <Benefit Icon={Briefcase} title="৬টি ইউনিক সাবস্ক্রিপশন বিক্রয়ের অধিকার" desc="নিজের ব্যবসা হিসেবে ৬টি ইউনিক সাবস্ক্রিপশন প্রোডাক্ট বিক্রি করার অধিকার পান।" />
              <Benefit Icon={Globe} title="৫-পেজ ওয়েবসাইট + .shop ডোমেইন" desc="১ বছরের ডোমেইন, ২ মাস BDIX/Cloud হোস্টিং, ৪টি কাস্টম ব্যানার অন্তর্ভুক্ত।" />
              <Benefit Icon={Sparkles} title="Canva Pro + CapCut Pro ফ্রি" desc="১২ মাসের ফ্রি আপডেটের সাথে প্রতি মাসে মার্কেটিং ও সার্ভিস চার্জ মাত্র ৳২,১৫০।" />
            </div>

            {/* Monthly charge callout */}
            <div className="font-bengali rounded-2xl bg-amber-400/10 border border-amber-400/30 p-4 mb-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-400/20 grid place-items-center shrink-0">
                  <Pin className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-amber-300">প্রতি মাসে ৳২,১৫০ মার্কেটিং ও সার্ভিস চার্জ</div>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">
                    স্ট্যান্ডার্ড প্যাকেজে মার্কেটিং এবং সার্ভিস চার্জ হিসেবে প্রতি মাসে ২১৫০ টাকা করে চার্জ করা হয়। এটি পণ্যের নিয়মিত আপডেট, ওয়েবসাইট মেইনটেন্যান্স এবং কাস্টমার সাপোর্ট নিশ্চিত করে।
                  </p>
                </div>
              </div>
            </div>

            {/* Profit split visual */}
            <div className="rounded-2xl bg-navy-deep/60 border border-purple-brand/30 p-4 mb-5">
              <div className="font-bengali flex items-center gap-2 text-[11px] uppercase tracking-wider text-purple-brand font-bold mb-3">
                <Wallet className="w-3.5 h-3.5" />
                রিসেল করলে আপনার লাভের ভাগ
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-center">
                  <div className="text-3xl font-display font-bold text-emerald-400">৬০%</div>
                  <div className="font-bengali text-[10px] text-white/60 uppercase tracking-wide mt-1">পার্সোনাল অ্যাকাউন্ট বিক্রিতে</div>
                  <div className="font-bengali text-[10px] text-white/40 mt-0.5">(Webhut ৪০% রাখে)</div>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/10 border border-amber-400/40 p-3 text-center">
                  <div className="text-3xl font-display font-bold text-amber-300">৮০%</div>
                  <div className="font-bengali text-[10px] text-white/70 uppercase tracking-wide mt-1">শেয়ার্ড অ্যাকাউন্ট বিক্রিতে</div>
                  <div className="font-bengali inline-flex items-center gap-1 text-[10px] text-amber-300/80 mt-0.5">
                    <Flame className="w-3 h-3" /> সর্বোচ্চ মার্জিন
                  </div>
                </div>
              </div>
              <p className="font-bengali text-[11px] text-white/60 mt-3 leading-relaxed">
                বিজ্ঞাপন খরচ বাদ দিলেও বাকি মার্জিন যথেষ্ট — এটি একটি আসল আয়ের উৎস।{" "}
                <span className="text-amber-300 font-semibold">সময়সীমা সীমিত।</span>
              </p>
            </div>

            <a
              href={waLink("Standard (Reseller)")}
              target="_blank"
              rel="noreferrer"
              className="font-bengali mt-auto block text-center w-full bg-purple-brand hover:bg-purple-glow text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-purple-brand/30"
            >
              স্ট্যান্ডার্ড দিয়ে আয় শুরু করুন →
            </a>
          </div>
        </div>

        {/* AI chat nudge */}
        <div className="mt-10 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-full bg-purple-brand/20 text-purple-brand grid place-items-center shrink-0">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="font-bengali font-semibold text-white">আরও প্রশ্ন আছে?</div>
            <div className="font-bengali text-sm text-white/60">
              আমাদের AI অ্যাসিস্ট্যান্ট বাংলা ও ইংরেজিতে ২৪/৭ উত্তর দেয়। যদি সে সাহায্য করতে না পারে, তাহলে তাৎক্ষণিকভাবে WhatsApp-&nbsp;এ&nbsp; আমাদের টিমের সাথে যোগাযোগ করিয়ে দেওয়া হবে।
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_PHONE}`}
            target="_blank"
            rel="noreferrer"
            className="font-bengali shrink-0 bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            এখনই WhatsApp করুন
          </a>
        </div>
      </div>
    </section>
  );
}

function Benefit({ Icon, title, desc }: { Icon: LucideIcon; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-purple-brand/15 text-purple-brand grid place-items-center shrink-0">
        <Icon className="w-4.5 h-4.5" strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-bengali text-white font-semibold text-sm leading-tight">{title}</div>
        <div className="font-bengali text-white/60 text-xs mt-0.5 leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}
