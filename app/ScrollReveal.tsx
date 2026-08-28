"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".hero-copy",
  ".hero-art",
  ".section",
  ".about-photo-wrap",
  ".about-copy",
  ".section-heading",
  ".concern-grid",
  ".step-list",
  ".quote-band",
  ".faq-list",
  ".final-cta",
];

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    document.documentElement.classList.add("js-reveal");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelectors.join(", "))
    );

    elements.forEach((element) => {
      element.dataset.reveal = "";

      const siblingIndex = Array.from(element.parentElement?.children ?? []).indexOf(
        element
      );
      const delay = Math.max(0, siblingIndex % 4) * 70;
      element.style.setProperty("--reveal-delay", `${delay}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    const fallback = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add("is-visible"));
    }, 1800);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      document.documentElement.classList.remove("js-reveal");
    };
  }, []);

  return null;
}
