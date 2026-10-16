"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { external, links, nav } from "@/content/site";
import { scrollToSection } from "./scrollToSection";
import logoFull from "@/assets/brand/logo-full.webp";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      // Highlight the link for the section crossing a line a third of the way down the viewport.
      const line = window.innerHeight / 3;
      const hit = sections.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      });
      setCurrent(hit ? `#${hit.id}` : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Opened on a link like /#team: line the heading up the same way a click does.
  useEffect(() => {
    // Wait for images to settle the layout, then override the browser's own anchor jump.
    // Runs twice: the browser's native jump can land after the first pass.
    const timers: number[] = [];
    const align = () => {
      if (!nav.some((item) => item.href === window.location.hash)) return;
      for (const ms of [50, 400]) {
        timers.push(window.setTimeout(() => scrollToSection(window.location.hash, "auto"), ms));
      }
    };
    if (document.readyState === "complete") align();
    else window.addEventListener("load", align, { once: true });
    // Hash typed into the address bar on an already-open page.
    const onHash = () => nav.some((item) => item.href === window.location.hash) && scrollToSection(window.location.hash, "auto");
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("load", align);
      window.removeEventListener("hashchange", onHash);
      timers.forEach(clearTimeout);
    };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, "", href);
    if (!open) return void scrollToSection(href);
    // Let the closing menu release its scroll lock before scrolling.
    setOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(href)));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest("header")) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    // Keep keyboard and screen-reader focus inside the open menu.
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    behind.forEach((el) => el && (el.inert = true));
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el && (el.inert = false));
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header className="container-x fixed inset-x-0 top-0 z-50 pt-[max(0.625rem,env(safe-area-inset-top))] md:pt-4">
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      {/* Same width as the content container, so the nav edges line up with the sections. */}
      <nav
        aria-label="Main"
        className={`w-full rounded-[28px] border transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled || open
            ? "border-white/10 bg-ink-2/90 shadow-2xl shadow-black/40 backdrop-blur-xl"
            : "border-white/10 bg-black/35 backdrop-blur-md"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3 pl-4 pr-2 md:grid md:h-16 md:grid-cols-[1fr_auto_1fr] md:pl-5">
          <a href="#top" aria-label="Bambu Training home" className="flex min-h-11 items-center gap-2.5 justify-self-start">
            <Image src={logoFull} alt="" height={36} className="h-9 w-auto" />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    aria-current={active ? "location" : undefined}
                    className={`flex min-h-11 items-center rounded-full px-4 text-sm transition-colors duration-200 ${
                      active ? "bg-white/10 text-shell" : "text-white/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1 justify-self-end">
            <a href={links.checkoutMonthly} {...external} className="btn btn-light min-h-10 px-4 text-sm md:px-5">
              Start Free Trial
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 cursor-pointer place-items-center rounded-full text-white md:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <ul className="overflow-hidden" inert={!open}>
            {nav.map((item) => (
              <li key={item.href} className="border-t border-white/5">
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  aria-current={current === item.href ? "location" : undefined}
                  className={`flex min-h-14 items-center px-5 text-2xl font-medium tracking-tight ${
                    current === item.href ? "text-shell" : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="px-5 pb-5 pt-2">
              <a href={links.discoveryChat} {...external} className="btn btn-ghost w-full">
                Book discovery chat
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
