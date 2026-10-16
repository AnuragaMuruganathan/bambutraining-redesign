"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { coaches, external, links, programs, tracks } from "@/content/site";
import { scrollToSection } from "./scrollToSection";
import { ArrowIcon, CheckIcon } from "./icons";

export function Programs() {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState<{ src: StaticImageData; alt: string } | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const track = tracks[active];
  const coach = coaches.find((c) => c.id === track.coach)!;

  // Track tiles elsewhere on the page link to #program-<id>: open that tab and scroll here.
  // Handled on click (not hashchange) so the same tile works when clicked twice.
  useEffect(() => {
    const open = (hash: string) => {
      const index = tracks.findIndex((t) => `#program-${t.id}` === hash);
      if (index < 0) return false;
      setActive(index);
      scrollToSection("#programs");
      return true;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#program-"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      if (open(a.getAttribute("href")!)) {
        e.preventDefault();
        history.replaceState(null, "", "#programs");
      }
    };
    if (open(window.location.hash)) history.replaceState(null, "", "#programs");
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (zoomed) dialogRef.current?.showModal();
  }, [zoomed]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % tracks.length,
      ArrowLeft: (active - 1 + tracks.length) % tracks.length,
      Home: 0,
      End: tracks.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = keys[e.key];
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="programs" className="section">
      <div className="container-x">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 data-reveal className="h2">{programs.title}</h2>
            <p data-reveal className="mt-3 text-base text-mist md:text-lg">{programs.body}</p>
          </div>

          {/* A 3x2 grid on phones so all six programs are visible without hidden scrolling. */}
          <div
            data-reveal
            role="tablist"
            aria-label="Training programs"
            onKeyDown={onKeyDown}
            className="grid grid-cols-3 gap-1 rounded-3xl border border-white/10 bg-ink-3 p-1.5 sm:flex sm:w-max sm:rounded-full"
          >
            {tracks.map((t, i) => {
              const selected = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`min-h-11 cursor-pointer rounded-full px-5 text-sm font-medium transition-colors duration-200 md:px-6 ${
                    selected ? "bg-shell text-ink-2" : "text-white/70 hover:text-white"
                  }`}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={track.id}
          role="tabpanel"
          id={`panel-${track.id}`}
          aria-labelledby={`tab-${track.id}`}
          className="mt-6 grid animate-[panel-in_500ms_var(--ease-out-quint)] grid-cols-2 gap-3 motion-reduce:animate-none md:mt-8 md:gap-4 lg:grid-cols-12"
        >
          {/* Cover */}
          <div className="card col-span-2 flex aspect-[16/10] items-end p-5 sm:aspect-[2/1] md:p-8 lg:col-span-8 lg:aspect-auto lg:min-h-[400px]">
            <Image
              src={track.cover}
              alt={`${track.name} program athlete`}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              placeholder="blur"
              className="-z-10 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <h3 className="headline text-4xl md:text-6xl">
              {track.name}
              <span className="mt-2 block text-lg font-normal tracking-tight text-shell md:text-2xl">{track.title}</span>
            </h3>
          </div>

          {/* Details */}
          <div className="card col-span-2 flex flex-col justify-between gap-8 border border-white/10 p-5 md:p-7 lg:col-span-4">
            <div>
              <p className="text-lg font-medium tracking-tight">What you get</p>
              <ul className="mt-5 space-y-4">
                {track.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-white/85">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-shell/15 text-shell">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <a href={links.checkoutMonthly} {...external} className="btn btn-light group w-full">
              {programs.cta}
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Coach */}
          <div className="card col-span-2 flex min-h-[320px] flex-col justify-end p-5 md:p-7 lg:col-span-6">
            <Image
              src={coach.image}
              alt={`Coach ${coach.name}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="-z-10 object-cover object-[center_22%]"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="label text-shell">Your {track.name} coach</span>
                <p className="mt-2 text-2xl font-medium tracking-tight">{coach.name}</p>
                <p className="mt-1 max-w-xs text-sm text-white/80">{coach.bio}</p>
              </div>
              <a href={links.discoveryChat} {...external} className="btn btn-ghost shrink-0 backdrop-blur-sm">
                Book discovery chat
              </a>
            </div>
          </div>

          {/* Example days: the workout is set inside the image, so open it full size to read. */}
          {track.days.map((day, i) => {
            const alt = `Example day ${i + 1} on the ${track.name} program`;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setZoomed({ src: day, alt })}
                aria-label={`${alt}, open full size`}
                className="card group aspect-[4/5] cursor-zoom-in lg:col-span-3"
              >
                <Image
                  src={day}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1.5 text-[0.8125rem] font-medium backdrop-blur-md">
                  Tap to read
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setZoomed(null)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto max-h-[92svh] max-w-[92vw] overflow-visible bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {zoomed && (
          <div className="relative">
            <Image
              src={zoomed.src}
              alt={zoomed.alt}
              sizes="(min-width: 768px) 720px, 92vw"
              className="h-auto max-h-[92svh] w-auto rounded-2xl"
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
              autoFocus
              className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/70 text-xl text-white backdrop-blur-md"
            >
              ×
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
