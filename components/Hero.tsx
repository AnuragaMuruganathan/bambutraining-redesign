import Image from "next/image";
import { external, hero, links } from "@/content/site";
import { ArrowIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="p-2 md:p-3">
      <div className="card flex min-h-[max(600px,92svh)] flex-col justify-end md:h-[min(94svh,940px)]">
        <Image
          src={hero.image}
          alt="Athlete holding a barbell in the front rack position at Bambu HQ"
          fill
          preload
          sizes="100vw"
          quality={85}
          placeholder="blur"
          className="-z-10 object-cover object-[55%_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.05)_22%,rgba(0,0,0,0.6)_50%,rgba(0,0,0,0.95)_100%)] md:bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_28%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.94)_100%)]"
        />
        {/* Darken the left on desktop so the headline doesn't sit on the athlete. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0)_60%)] md:block"
        />

        {/* container-x inside the full-bleed card keeps the text on the same edge as the sections below. */}
        <div className="container-x grid gap-6 pb-8 pt-32 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-10 md:pb-14">
          <h1 data-reveal className="headline text-[2.5rem] sm:text-6xl lg:text-[5rem]">
            {hero.title}
          </h1>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <p className="max-w-md text-base leading-relaxed text-white/85 md:text-lg">{hero.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={links.checkoutMonthly} {...external} className="btn btn-light group">
                {hero.cta}
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#programs" className="btn btn-ghost backdrop-blur-sm">
                Explore programs
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
