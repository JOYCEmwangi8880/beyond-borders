import { useEffect, useState } from "react";
import type { VisaType } from "@/lib/immigration-data";

const KEY = "bb:selection";
const CHECK_KEY = "bb:checklist";

export interface Selection {
  countrySlug: string;
  visaType: VisaType;
  travelDate?: string;
  updatedAt: number;
}

function isBrowser() {
  return typeof window !== "undefined";
}

export function getSelection(): Selection | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Selection) : null;
  } catch {
    return null;
  }
}

export function saveSelection(s: Selection) {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event("bb:selection-change"));
}

export function useSelection() {
  const [sel, setSel] = useState<Selection | null>(null);
  useEffect(() => {
    setSel(getSelection());
    const h = () => setSel(getSelection());
    window.addEventListener("bb:selection-change", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("bb:selection-change", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return [sel, saveSelection] as const;
}

export function getChecked(): Record<string, boolean> {
  if (!isBrowser()) return {};
  try {
    return JSON.parse(window.localStorage.getItem(CHECK_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function useChecklistState() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    setChecked(getChecked());
  }, []);
  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (isBrowser()) window.localStorage.setItem(CHECK_KEY, JSON.stringify(next));
      return next;
    });
  };
  return { checked, toggle };
}
