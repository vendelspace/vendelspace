"use client";

import { useEffect } from "react";

const TARGETS = [
  ".section > .eyebrow",
  ".section > h2",
  ".section > .sub",
  ".center",
  ".bento > li",
  ".steps > li",
  ".delivery",
  ".feature-list > li",
  ".plans > li",
  ".cta > *",
  ".footer-top",
].join(",");

/** Fades blocks in as they scroll into view. Without JS everything stays visible. */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const el = target as HTMLElement;
          observer.unobserve(el);
          const index = Array.from(el.parentElement!.children).indexOf(el);
          // `translate`, not `transform`: the raised bento card already uses transform.
          el.animate(
            [
              { opacity: 0, translate: "0 24px" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 600, delay: Math.min(index, 4) * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          );
          el.style.opacity = "";
          el.classList.add("seen");
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const elements = document.querySelectorAll<HTMLElement>(TARGETS);
    elements.forEach((el) => {
      // Hide only what is still below the screen, so nothing already visible flashes.
      if (el.getBoundingClientRect().top > window.innerHeight) el.style.opacity = "0";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      elements.forEach((el) => (el.style.opacity = ""));
    };
  }, []);

  return null;
}
