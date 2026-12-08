"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { offers, type OfferId } from "@/components/home/offers/offersData";

export const OFFER_MS = 10000;

export function useOfferCarousel(initial: OfferId = "consult") {
  const reduce = useReducedMotion();
  const tabsRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [auto, setAuto] = useState(true);
  const [active, setActive] = useState<OfferId>(initial);
  const current = offers.find((o) => o.id === active) ?? offers[0];
  const playing = Boolean(auto && inView && !reduce);

  useEffect(() => {
    const node = tabsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      setActive((currentId) => {
        const index = offers.findIndex((offer) => offer.id === currentId);
        return offers[(index + 1) % offers.length].id;
      });
    }, OFFER_MS);
    return () => window.clearTimeout(id);
  }, [active, playing]);

  const selectOffer = (id: OfferId) => {
    setAuto(false);
    setActive(id);
  };

  return { tabsRef, active, current, playing, auto, selectOffer };
}
