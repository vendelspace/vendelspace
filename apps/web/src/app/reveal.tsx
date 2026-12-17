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

/**
 * Fades blocks in every time they scroll into view, from either direction, and replays the
 * hero. Without JS everything stays visible.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = document.querySelectorAll<HTMLElement>(TARGETS);
    const hero = document.querySelector<HTMLElement>(".hero");

    // Plays a block once it is a little way inside the screen.
    const enter = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target, boundingClientRect } of entries) {
          const el = target as HTMLElement;
          if (!isIntersecting || el.classList.contains("seen")) continue;
          const from = boundingClientRect.top < window.innerHeight / 2 ? "0 -24px" : "0 24px";
          const index = Array.from(el.parentElement!.children).indexOf(el);
          // `translate`, not `transform`: the raised bento card already uses transform.
          el.animate(
            [
              { opacity: 0, translate: from },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 600, delay: Math.min(index, 4) * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          );
          el.style.opacity = "";
          el.classList.add("seen");
        }
      },
      { rootMargin: "-8% 0px" },
    );

    // Resets it only after it has left the screen completely, so nothing blinks at the edges.
    const leave = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        const el = target as HTMLElement;
        if (el === hero) {
          // Removing .away restarts the CSS animations inside the hero.
          el.classList.toggle("away", !isIntersecting);
        } else if (!isIntersecting) {
          el.style.opacity = "0";
          el.classList.remove("seen");
        }
      }
    });

    elements.forEach((el) => {
      enter.observe(el);
      leave.observe(el);
    });
    if (hero) leave.observe(hero);

    return () => {
      enter.disconnect();
      leave.disconnect();
      hero?.classList.remove("away");
      elements.forEach((el) => {
        el.style.opacity = "";
        el.classList.remove("seen");
      });
    };
  }, []);

  return null;
}
