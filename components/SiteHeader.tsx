"use client";

import Link from "next/link";
import { useState } from "react";
import { asset } from "@/lib/paths";

const links = [
  { href: "/#top", label: "ГЛАВНАЯ" },
  { href: "/#uslugi", label: "УСЛУГИ" },
  { href: "/ceny/", label: "ЦЕНЫ" },
  { href: "/#o-nas", label: "О НАС" },
  { href: "/#proekty", label: "ПРОЕКТЫ" },
  { href: "/#kontakty", label: "КОНТАКТЫ" },
];

export function SiteHeader({ current }: { current?: "ceny" }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/#top" onClick={() => setOpen(false)}>
        <img src={asset("/images/logo-mark.png")} alt="" width={47} height={49} />
        <span>
          РАТОМКА
          <br />
          МЕТАЛЛОПРОФИЛЬ
        </span>
      </Link>
      <button
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-label="Меню"
        onClick={() => setOpen((v) => !v)}
      >
        Меню
      </button>
      <nav className={open ? "nav open" : "nav"}>
        {links.map((link) => (
          <a
            key={link.href}
            href={asset(link.href)}
            aria-current={current === "ceny" && link.href === "/ceny/" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
