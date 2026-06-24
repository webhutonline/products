import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KEY = "webhut_intro_seen_v1";

export default function GlassIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(KEY)) return;
    setShow(true);
    sessionStorage.setItem(KEY, "1");
    const t = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-navy-deep/90 backdrop-blur-2xl"
        >
          {/* glow orbs */}
          <motion.div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-purple-brand/40 blur-3xl"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <motion.div
            className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-pink-500/30 blur-3xl"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
          />

          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.05, opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative px-10 py-8 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl"
          >
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "backOut", delay: 0.2 }}
              className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-brand to-pink-500 grid place-items-center text-white font-display font-bold text-3xl shadow-lg shadow-purple-brand/50"
            >
              W
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-4 text-center font-display font-bold text-2xl text-white tracking-tight"
            >
              Webhut Online
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-1 text-center text-xs text-white/60"
            >
              Premium tools, wholesale prices
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
