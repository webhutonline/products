import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { chatAssistant } from "@/lib/chat-assistant.functions";

const WHATSAPP_PHONE = "8801842659524";

type Msg = { role: "assistant" | "user"; content: string; time: string };

const QUICK_REPLIES = [
  "Basic vs Standard package?",
  "Reseller profit কত?",
  "Delivery time?",
  "Payment options?",
];

const now = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function LiveChat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! Welcome to Webhut Online. I'm here 24/7 to answer your questions about our tools & packages — in English or বাংলা. How can I help?",
      time: now(),
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const askAssistant = useServerFn(chatAssistant);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [msgs, open]);

  const send = async (raw: string) => {
    const t = raw.trim();
    if (!t || busy) return;
    const userMsg: Msg = { role: "user", content: t, time: now() };
    const next = [...msgs, userMsg];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const { reply } = await askAssistant({
        data: {
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        },
      });
      setMsgs((m) => [...m, { role: "assistant", content: reply, time: now() }]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Connection issue. Please reach us on WhatsApp 👉 https://wa.me/" + WHATSAPP_PHONE,
          time: now(),
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const waLink = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    "Hi Webhut, I have a question.",
  )}`;

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Live chat"
        className="fixed bottom-5 right-5 z-[90] w-14 h-14 rounded-full bg-purple-brand hover:bg-purple-glow text-white shadow-xl shadow-purple-brand/40 grid place-items-center transition-all hover:scale-105"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7l-5 4V4z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-navy-deep animate-pulse" />
          </>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-5 z-[90] w-[calc(100vw-2.5rem)] sm:w-[26rem] max-h-[75vh] flex flex-col rounded-2xl overflow-hidden bg-card border border-border shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-200">
          {/* Header */}
          <div className="bg-gradient-to-br from-purple-brand to-purple-glow text-white px-4 py-3 flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full bg-white/20 grid place-items-center font-bold">
              W
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-purple-brand" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm leading-tight">Webhut AI Assistant</div>
              <div className="text-[11px] text-white/80">Online • English / বাংলা</div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-background">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap leading-relaxed ${
                    m.role === "user"
                      ? "bg-purple-brand text-white rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  <div>{m.content}</div>
                  <div className={`text-[9px] mt-1 ${m.role === "user" ? "text-white/70" : "text-muted-foreground"}`}>
                    {m.time}
                  </div>
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="bg-muted text-muted-foreground rounded-2xl rounded-bl-sm px-3 py-2 text-sm">
                  <span className="inline-flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          {msgs.length < 3 && !busy && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5 bg-background">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-muted hover:bg-purple-brand/10 hover:text-purple-brand border border-border text-muted-foreground transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
            className="flex items-center gap-2 p-2 border-t border-border bg-card"
          >
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type in English or বাংলা..."
              disabled={busy}
              className="flex-1 bg-muted text-foreground text-sm px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-brand/40 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={busy || !text.trim()}
              className="w-9 h-9 rounded-lg bg-purple-brand hover:bg-purple-glow disabled:opacity-50 text-white grid place-items-center transition-colors"
              aria-label="Send"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m2 21 21-9L2 3v7l15 2-15 2z"/></svg>
            </button>
          </form>

          {/* WhatsApp CTA */}
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-semibold py-2.5 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.2-.8.9-.9 1.1-.3.2-.5.1c-1.5-.7-2.4-1.3-3.4-3-.3-.5.3-.4.7-1.3.1-.2 0-.3 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3 2.1 3.2 5 4.4c1.8.8 2.5.9 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.3-1.4c1.4.7 2.9 1.1 4.7 1.1 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
            </svg>
            Talk to a Human on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
