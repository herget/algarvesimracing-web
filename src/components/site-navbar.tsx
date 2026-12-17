"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { bp } from "@/lib/utils";
import { navLinks } from "@/data/site";

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 1000px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header className="mast" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <nav className="frame" aria-label="Main navigation" onClick={event => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        <Link href="/" aria-label="Algarve SimRacing home" className="logo">
          <Image src={bp("/assets/asr-logo-nav.svg")} alt="Algarve SimRacing" width={136} height={50} priority />
        </Link>
        <button ref={toggle} aria-label={open ? "Close menu" : "Open menu"} aria-controls="routes"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="routes" data-open={open}>
          {navLinks.map(item => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
        <Link className="action" href="/pricing#booking">Book a session</Link>
      </nav>
    </header>
  );
}
