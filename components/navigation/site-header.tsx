"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navigationItems = [
  { href: "#about", label: "Academic background" },
  { href: "#career-paths", label: "Career exploration" },
  { href: "#network-security", label: "Network security" },
  { href: "#future-prospects", label: "Future prospects" },
  { href: "#skills", label: "Skills & gaps" },
  { href: "#development-plan", label: "Development plan" },
  { href: "#reflection", label: "Reflection" },
  { href: "#evidence", label: "Evidence & references" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("has-client-navigation");

    return () => {
      document.documentElement.classList.remove("has-client-navigation");
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const marker = window.innerHeight * 0.36;
      let currentHref: string | null = null;

      for (const item of navigationItems) {
        const section = document.querySelector<HTMLElement>(item.href);
        if (section && section.getBoundingClientRect().top <= marker) {
          currentHref = item.href;
        }
      }

      setActiveHref(currentHref);
    };

    const scheduleUpdate = () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      frame = requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home">
          GOKULNATH
        </a>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuButtonRef}
          type="button"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
        <nav
          aria-label="Main navigation"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navigationItems.map((item) => (
            <a
              aria-current={activeHref === item.href ? "location" : undefined}
              href={item.href}
              key={item.href}
              onClick={() => {
                setActiveHref(item.href);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
