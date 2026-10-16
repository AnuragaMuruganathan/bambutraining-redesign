import Image from "next/image";
import { coaches, external, links, team } from "@/content/site";
import { ArrowIcon } from "./icons";

export function Team() {
  return (
    <section id="team" className="section">
      <div className="container-x">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 data-reveal className="h2 max-w-2xl">{team.title}</h2>
            <p data-reveal className="mt-3 text-base text-mist md:text-lg">{team.body}</p>
          </div>
          <a data-reveal href={links.discoveryChat} {...external} className="btn btn-light group self-start lg:self-auto">
            {team.cta}
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* A swipeable row on phones instead of three full-screen cards; a grid from sm up. */}
        <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:mt-8 md:gap-4">
          {coaches.map((c, i) => (
            <li
              key={c.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="card group flex aspect-[4/5] w-[78%] shrink-0 snap-start flex-col justify-between p-4 sm:w-auto md:p-5"
            >
              <Image
                src={c.image}
                alt={`Coach ${c.name}`}
                fill
                sizes="(min-width: 640px) 33vw, 80vw"
                placeholder="blur"
                className="-z-10 object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/35 via-30% to-transparent to-60%" />
              <ul className="flex gap-1.5">
                {c.tags.map((t) => (
                  <li key={t} className="rounded-full bg-black/55 px-3 py-1 text-[0.8125rem] backdrop-blur-md">
                    {t}
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="text-xl font-medium tracking-tight md:text-2xl">{c.name}</h3>
                {/* Reserve two lines so names line up across cards whatever the bio length. */}
                <p className="mt-1 min-h-10 text-sm text-white/80">{c.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
