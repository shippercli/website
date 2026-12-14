"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./theme-toggle";
import "./nav.css";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header
      className="masthead"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-button")?.focus();
        }
      }}
    >
      <div className="wrap">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>Shipper</Link>
        <div className="tools">
          <button id="menu-button" aria-expanded={open} aria-controls="primary"
            onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
          <nav id="primary" aria-label="Main" data-open={open} onClick={() => setOpen(false)}>
            {["Providers", "Specs", "Docs"].map(label => {
              const href = "/" + label.toLowerCase();
              return <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}>{label}</Link>;
            })}
            <a href="https://github.com/shippercli/cli">GitHub ↗</a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
