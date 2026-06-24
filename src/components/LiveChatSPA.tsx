import { useState } from "react";

const WHATSAPP_PHONE = "8801842659524";

export default function LiveChatSPA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Live Chat"
        className="fixed z-50 bottom-5 right-5 w-14 h-14 rounded-full bg-gradient-to-r from-purple-brand to-purple-glow text-white shadow-lg shadow-purple-brand/40 hover:scale-110 transition-transform grid place-items-center"
      >
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed z-50 bottom-24 right-5 w-[90vw] max-w-md rounded-2xl bg-card border border-border shadow-2xl overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-brand to-purple-glow px-5 py-4">
            <h3 className="text-white font-semibold text-lg">Webhut Online Support</h3>
            <p className="text-white/80 text-sm mt-0.5">We're here to help! 24/7</p>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4">
            <div className="bg-secondary/50 rounded-xl p-4 text-sm text-foreground">
              <p className="mb-3">👋 Hi! Welcome to Webhut Online.</p>
              <p>Get instant answers on WhatsApp — in English or বাংলা. How can we help?</p>
            </div>

            {/* Quick Options */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Quick Questions:</p>
              {[
                "I want to buy bulk tools",
                "Tell me about reseller packages",
                "What's the delivery time?",
                "Payment options available?",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    window.open(
                      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(q)}`,
                      "_blank"
                    );
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-lg bg-secondary hover:bg-accent text-sm text-foreground transition-colors border border-border"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold py-3 rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.2-.8.9-.9 1.1-.3.2-.5.1c-1.5-.7-2.4-1.3-3.4-3-.3-.5.3-.4.7-1.3.1-.2 0-.3 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3 2.1 3.2 5 4.4c1.8.8 2.5.9 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.3-1.4c1.4.7 2.9 1.1 4.7 1.1 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
