"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/config/site";

const listeners = new Set<() => void>();
let current: Lang | undefined;

function read(): Lang {
  if (!current) {
    try {
      current = localStorage.getItem("lang") === "ar" ? "ar" : "en";
    } catch {
      current = "en"; // storage can be blocked in in-app browsers
    }
  }
  return current;
}

function setLang(next: Lang) {
  current = next;
  try {
    localStorage.setItem("lang", next);
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/** Current language, remembered between visits. The static HTML is always English. */
export function useLang() {
  return [useSyncExternalStore(subscribe, read, () => "en" as Lang), setLang] as const;
}
