import Image from "next/image";
import { intro, tracks } from "@/content/site";
import logoIcon from "@/assets/brand/logo-icon.webp";

export function Intro() {
  const [baliHq, coaching, partnerGyms] = intro.features;

  return (
    <section className="section">
      <div className="container-x grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:grid-rows-[minmax(320px,auto)_minmax(320px,auto)]">
        {/* Headline */}
        <div data-reveal className="card col-span-2 flex flex-col justify-end gap-6 bg-shell p-6 text-ink-2 md:p-9">
          <Image src={logoIcon} alt="" width={32} height={32} className="invert" />
          <div>
            <h2 className="h2">
              {intro.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-2/80">{intro.body}</p>
          </div>
        </div>

        {/* Coaching: tall */}
        <Feature
          feature={coaching}
          sizes="(min-width: 1024px) 25vw, 100vw"
          className="col-span-2 aspect-[4/3] sm:aspect-[16/9] lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-auto"
        />

        <Feature
          feature={baliHq}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="aspect-square lg:col-start-4 lg:row-start-1 lg:aspect-auto"
        />
        <Feature
          feature={partnerGyms}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="aspect-square lg:col-start-4 lg:row-start-2 lg:aspect-auto"
        />

        {/* All six tracks */}
        <ul data-reveal className="col-span-2 grid grid-cols-3 grid-rows-2 gap-3 md:gap-4 lg:col-start-1 lg:row-start-2">
          {tracks.map((t) => (
            <li key={t.id}>
              <a
                href={`#program-${t.id}`}
                className="card group flex aspect-[4/3] h-full items-end p-3 md:p-4 lg:aspect-auto"
              >
                <Image
                  src={t.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, 33vw"
                  placeholder="blur"
                  className="-z-10 scale-110 object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.18]"
                />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="text-sm font-medium md:text-base">{t.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Feature({
  feature,
  sizes,
  className,
}: {
  feature: (typeof intro.features)[number];
  sizes: string;
  className: string;
}) {
  return (
    <div data-reveal className={`card group flex items-end p-4 md:p-6 ${className}`}>
      <Image
        src={feature.image}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        className="-z-10 object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
      <div>
        <h3 className="text-base font-medium leading-tight tracking-tight md:text-xl">{feature.title}</h3>
        <p className="mt-1 text-[0.8125rem] text-white/75 md:text-sm">{feature.body}</p>
      </div>
    </div>
  );
}
