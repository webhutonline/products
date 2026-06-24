import { useEffect, useState } from "react";

type Props = {
  words: string[];
  className?: string;
  typingMs?: number;
  pauseMs?: number;
};

export default function TypingText({
  words,
  className = "",
  typingMs = 70,
  pauseMs = 1400,
}: Props) {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[idx % words.length];
    if (!deleting && sub === current) {
      const t = setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(t);
    }
    if (deleting && sub === "") {
      setDeleting(false);
      setIdx((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => {
        setSub((s) =>
          deleting ? current.substring(0, s.length - 1) : current.substring(0, s.length + 1),
        );
      },
      deleting ? typingMs / 2 : typingMs,
    );
    return () => clearTimeout(t);
  }, [sub, deleting, idx, words, typingMs, pauseMs]);

  return (
    <span className={className}>
      {sub}
      <span className="inline-block w-[2px] h-[0.9em] bg-current align-middle ml-1 animate-pulse" />
    </span>
  );
}
