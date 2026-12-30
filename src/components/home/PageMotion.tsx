"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { onFrame } from "@/lib/ticker";

/** Everything that eases in as it scrolls into view. */
const REVEAL = [
  ".section > h2",
  ".section > .lead",
  ".episode",
  ".episodes h3",
  ".period",
  ".work",
  ".stack",
  ".education",
  ".names li",
  ".gauge",
  ".others > div",
  ".skills > div",
  ".ending > :not(.ending-sky)",
].join(",");

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Smooth wheel scrolling, scroll reveals and the drifting sunrise. Does nothing under reduced motion. */
export function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09, anchors: { duration: 1.5, easing: easeInOut } });
    const stopScroll = onFrame((now) => lenis.raf(now), 0);

    // Only what is still below the fold is hidden, so nothing on screen ever blinks out.
    const waiting = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    waiting.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            (target as HTMLElement).style.transitionDelay = `${Math.min(i, 5) * 55}ms`;
            target.classList.add("shown");
            observer.unobserve(target);
          });
      },
      // The tall top margin also shows what a jump to an anchor skips over.
      { rootMargin: "100000px 0px -5% 0px" },
    );
    waiting.forEach((el) => observer.observe(el));

    const sky = document.querySelector<HTMLElement>(".ending-sky");
    const stopSky = onFrame(() => {
      const top = sky?.parentElement?.getBoundingClientRect().top ?? 0;
      if (sky && top < window.innerHeight) {
        sky.style.transform = `translate3d(0, ${(-Math.max(0, top) * 0.16).toFixed(1)}px, 0)`;
      }
    });

    return () => {
      stopScroll();
      stopSky();
      lenis.destroy();
      observer.disconnect();
      waiting.forEach((el) => el.classList.remove("reveal", "shown"));
    };
  }, []);

  return null;
}
