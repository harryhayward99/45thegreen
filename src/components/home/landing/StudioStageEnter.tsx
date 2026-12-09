"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Soft deceleration — long, even clip-path unveil */
export const studioEase = [0.33, 0.0, 0.2, 1] as const;

/** Seconds — one card unveil after assets are ready */
export const STUDIO_UNVEIL_DURATION = 2.4;
export const STUDIO_GLOW_DELAY = STUDIO_UNVEIL_DURATION + 0.18;
export const STUDIO_CTA_DELAY = STUDIO_UNVEIL_DURATION + 0.12;

export const studioUnveilTransition = {
  duration: STUDIO_UNVEIL_DURATION,
  ease: studioEase,
} as const;

const UNVEIL_ATTR = "studioUnveil";
const UNVEIL_EVENT = "studio-unveil-start";

/** Fire once when the Studio card begins unveiling (assets ready). */
export function signalStudioUnveilStart() {
  if (typeof document === "undefined") return;
  if (document.documentElement.dataset[UNVEIL_ATTR] === "1") return;
  document.documentElement.dataset[UNVEIL_ATTR] = "1";
  window.dispatchEvent(new Event(UNVEIL_EVENT));
}

export function resetStudioUnveil() {
  if (typeof document === "undefined") return;
  delete document.documentElement.dataset[UNVEIL_ATTR];
}

/** True after Studio unveil has been signalled for this page visit. */
export function useStudioUnveilStarted() {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setStarted(document.documentElement.dataset[UNVEIL_ATTR] === "1");
    };
    sync();
    const onStart = () => setStarted(true);
    window.addEventListener(UNVEIL_EVENT, onStart);
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-studio-unveil"],
    });
    return () => {
      window.removeEventListener(UNVEIL_EVENT, onStart);
      obs.disconnect();
    };
  }, []);

  return started;
}

/**
 * Card unveils bottom → top via clip-path once `ready`.
 * clip-path: inset(top right bottom left)
 */
export function StudioFrameEnter({
  children,
  className = "",
  ready = true,
  ...props
}: {
  children: ReactNode;
  className?: string;
  /** Wait for hero assets before starting the unveil */
  ready?: boolean;
} & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const go = Boolean(ready || reduce);

  useEffect(() => {
    if (!go) return;
    const node = ref.current;
    // Ignore the inactive phone/desktop twin (display:none ancestor)
    if (!node || node.getClientRects().length === 0) return;
    signalStudioUnveilStart();
  }, [go]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ willChange: reduce || !go ? undefined : "clip-path" }}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      animate={
        go
          ? { clipPath: "inset(0% 0% 0% 0%)" }
          : { clipPath: "inset(100% 0% 0% 0%)" }
      }
      transition={
        reduce
          ? { duration: 0 }
          : go
            ? { type: "tween", ...studioUnveilTransition }
            : { duration: 0 }
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Bottom CTAs appear after the unveil settles */
export function StudioCtaEnter({
  children,
  className = "",
  delay = STUDIO_CTA_DELAY,
  ready = true,
  ...props
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  ready?: boolean;
} & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  const go = Boolean(ready || reduce);

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
      transition={
        reduce
          ? { duration: 0 }
          : go
            ? { type: "tween", duration: 0.55, delay, ease: studioEase }
            : { duration: 0 }
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}
