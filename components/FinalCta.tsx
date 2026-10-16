import Image from "next/image";
import { external, finalCta, links } from "@/content/site";
import { ArrowIcon } from "./icons";

export function FinalCta() {
  return (
    <section className="px-2 pb-2 pt-[clamp(2.5rem,5vw,4.5rem)] md:px-3 md:pb-3">
      <div className="card flex min-h-[460px] items-end md:min-h-[440px]">
        <Image
          src={finalCta.image}
          alt="Athlete setting up for a heavy deadlift in dramatic light"
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover object-[70%_12%] md:object-[60%_12%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black from-35% via-black/70 to-black/0 md:bg-gradient-to-r md:from-black/90 md:from-0% md:via-black/50 md:to-transparent"
        />
        {/* Heading pinned to the card's left edge, copy and buttons to its right edge. */}
        <div className="grid w-full gap-6 px-5 pb-8 pt-40 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:px-10 md:pb-12">
          <h2 data-reveal className="h2 max-w-3xl lg:text-[4rem]">{finalCta.title}</h2>
          <div data-reveal className="md:flex md:flex-col md:items-end md:text-right">
            <p className="max-w-md text-base leading-relaxed text-white/85 md:text-lg">{finalCta.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:justify-end">
              <a href={links.checkoutMonthly} {...external} className="btn btn-light group">
                {finalCta.cta}
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={links.discoveryChat} {...external} className="btn btn-ghost backdrop-blur-sm">
                Book discovery chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
