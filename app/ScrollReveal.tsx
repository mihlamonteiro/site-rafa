"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".intro > div",
  ".intro > .torn-copy",
  ".about-photo-wrap",
  ".about-copy",
  ".section-heading",
  ".concern-card",
  ".step",
  ".quote-band > p",
  ".faq-list > details",
  ".final-cta > *",
].join(", ");

export default function ScrollReveal() {
  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelectors)
    ).filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight
    );

    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const element = entry.target as HTMLElement;
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          element.classList.add("reveal-enter");
          observer.unobserve(element);
          delay = Math.min(delay + 45, 135);
        });
      },
      {
        rootMargin: "0px 0px 12px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("reveal-enter");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
