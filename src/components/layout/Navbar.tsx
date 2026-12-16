"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/constants/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

const SECTION_LINKS = NAV_LINKS.filter((link) => link.href.startsWith("#"));
const SECTION_IDS = SECTION_LINKS.map((link) => link.href.slice(1));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activeId = useActiveSection(SECTION_IDS);
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const isHome = pathname === "/";

  const linkHref = (href: string) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);

    if (!isHome || !href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", href);
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const renderLinks = (mobile = false) =>
    NAV_LINKS.map((link) => {
      const active =
        link.href === "/resume"
          ? pathname === "/resume"
          : isHome && activeId === link.href.slice(1);

      return (
        <li key={link.href}>
          <a
            href={linkHref(link.href)}
            aria-current={active ? (link.href === "/resume" ? "page" : "location") : undefined}
            onClick={(event) => handleNavigation(event, link.href)}
            className={cn(
              mobile
                ? "block rounded-lg px-3 py-2.5 font-mono text-sm transition-colors hover:bg-[var(--color-bg-elevated)]"
                : "whitespace-nowrap font-mono text-xs uppercase tracking-wide transition-colors",
              active
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            )}
          >
            {link.label}
          </a>
        </li>
      );
    });

  return (
    <header className="site-navbar fixed left-0 right-0 top-0 z-40 print:hidden">
      <nav
        aria-label="Main navigation"
        className="mx-auto mt-3 flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/85 px-4 py-3 backdrop-blur-md sm:px-6"
      >
        <a
          href={isHome ? "#home" : "/#home"}
          onClick={(event) => handleNavigation(event, "#home")}
          className="shrink-0 font-mono text-sm font-semibold"
        >
          {SITE.name}
        </a>

        <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
          {renderLinks()}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="mx-3 mt-2 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] shadow-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 p-3">{renderLinks(true)}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
