"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { ui, type Lang } from "@/config/site";

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // In-app browsers often block the Clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;opacity:0";
    // A modal <dialog> makes the rest of the page inert, so stay inside it.
    (document.querySelector("dialog[open]") ?? document.body).append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

interface Props {
  getText: () => string;
  label: string;
  lang: Lang;
  className?: string;
}

export function CopyButton({ getText, label, lang, className = "btn" }: Props) {
  const [state, setState] = useState<"idle" | "copied" | "copyFailed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    setState((await copy(getText())) ? "copied" : "copyFailed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };
  const text = state === "idle" ? label : ui[state][lang];

  return (
    <m.button type="button" className={className} onClick={onClick} whileTap={{ scale: 0.96 }}>
      {state === "copied" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
      <span aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={text}
            className="inline-block"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.12 }}
          >
            {text}
          </m.span>
        </AnimatePresence>
      </span>
    </m.button>
  );
}
