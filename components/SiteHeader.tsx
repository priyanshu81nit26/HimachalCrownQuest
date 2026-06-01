"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navItems = [
  ["Home", "/"],
  ["Districts", "/districts"],
  ["Activities", "/activities"],
  ["Leaderboard", "/leaderboard"],
  ["Register", "/register"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = 0;

    function update() {
      const currentY = window.scrollY;
      const delta = currentY - lastY.current;
      setScrolled(currentY > 12);

      if (Math.abs(delta) > 2) {
        setHidden(currentY > 120 && delta > 0);
        lastY.current = currentY;
      }
    }

    function tick() {
      update();
      frame = requestAnimationFrame(tick);
    }

    tick();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <header className={`site-header ${hidden && !open ? "is-hidden" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true">
          <span />
          <strong>H</strong>
        </span>
        <span className="brand-word">
          Himachal<span>Crown</span>
        </span>
      </Link>

      <button
        className="icon-button nav-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>

      <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "is-active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <Link className="quiet-button" href="/signin">
          Sign in
        </Link>
        <Link className="quiet-button" href="/contact">
          Get in Touch
        </Link>
      </div>
    </header>
  );
}
