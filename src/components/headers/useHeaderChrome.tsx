"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const THEME_SCROLLED = "#c8e6d0";
const THEME_TOP = "#1a2e22";

function setThemeColor(color: string) {
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", color);
}

type HeaderChromeValue = {
  open: boolean;
  setOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  scrolled: boolean;
};

const HeaderChromeContext = createContext<HeaderChromeValue | null>(null);

export function HeaderChromeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled(next);
      setThemeColor(next ? THEME_SCROLLED : THEME_TOP);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const value = useMemo(
    () => ({ open, setOpen, scrolled }),
    [open, scrolled],
  );

  return (
    <HeaderChromeContext.Provider value={value}>
      {children}
    </HeaderChromeContext.Provider>
  );
}

export function useHeaderChrome() {
  const ctx = useContext(HeaderChromeContext);
  if (!ctx) {
    throw new Error("useHeaderChrome must be used within HeaderChromeProvider");
  }
  return ctx;
}

/** Optional read for siblings that may render outside the provider during tests */
export function useHeaderChromeOptional() {
  return useContext(HeaderChromeContext);
}

export const MENU_ITEM_STAGGER = 0.07;
export const MENU_ITEM_BASE_DELAY = 0.18;
