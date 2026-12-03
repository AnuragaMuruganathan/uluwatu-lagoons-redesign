"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { bookingUrl } from "@/data/villas";

const links = [
  ["Stay", "stay"],
  ["Villas", "villas"],
  ["Bungalows", "bungalows"],
  ["Retreat & Café", "retreat"],
  ["Contact", "contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("start");

  useEffect(() => {
    const sections = ["start", ...links.map(([, id]) => id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#start" aria-label="Uluwatu Lagoons home" onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" width={400} height={400} alt="" priority unoptimized />
          <span className="brand-words">Uluwatu Lagoons<small>Retreat & Villas</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button header-book" href={bookingUrl} target="_blank" rel="noreferrer">Book now</a>
        <button
          className={`menu-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-links">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
          <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
          <p>Pecatu, Uluwatu, Bali</p>
        </nav>
      )}
    </header>
  );
}
