"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    ).flatMap((section) => {
      const topLevelArticles = Array.from(
        section.querySelectorAll<HTMLElement>("article"),
      ).filter((article) => !article.parentElement?.closest("article"));

      return topLevelArticles.length ? topLevelArticles : [section];
    });
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!targets.length || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          (entry.target as HTMLElement).dataset.reveal = entry.isIntersecting
            ? "visible"
            : "pending";
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -48px 0px" },
    );

    const revealAll = () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.dataset.reveal = "visible";
      });
      document.documentElement.classList.remove("has-scroll-reveal");
    };

    if (reducedMotion.matches) {
      revealAll();
      return;
    }

    targets.forEach((target) => {
      const siblings =
        target.tagName === "ARTICLE" && target.parentElement
          ? Array.from(target.parentElement.children).filter(
              (sibling) => sibling.tagName === "ARTICLE",
            )
          : [];
      const index = siblings.indexOf(target);
      target.dataset.reveal = "pending";
      target.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * 80, 320)}ms`,
      );
      observer.observe(target);
    });

    document.documentElement.classList.add("has-scroll-reveal");

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        revealAll();
      }
    };

    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", handleMotionChange);
      document.documentElement.classList.remove("has-scroll-reveal");
      targets.forEach((target) => {
        delete target.dataset.reveal;
        target.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
