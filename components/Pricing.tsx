import Image from "next/image";
import { external, links, pricing } from "@/content/site";
import { ArrowIcon, CheckIcon } from "./icons";

export function Pricing() {
  const plans = [
    { ...pricing.monthly, href: links.checkoutMonthly, featured: false },
    { ...pricing.yearly, href: links.checkoutYearly, featured: true },
  ];

  return (
    <section id="plan" className="section">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2 data-reveal className="h2">{pricing.title}</h2>
          <p data-reveal className="mt-3 text-base text-mist md:text-lg">{pricing.body}</p>
        </div>

        <div className="mt-6 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {plans.map((p, i) => (
            <div
              key={p.label}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className={`card flex flex-col p-6 md:p-8 ${p.featured ? "bg-shell text-ink-2" : "border border-white/10"}`}
            >
              {/* Fixed height so the badge doesn't push one price lower than the other. */}
              <div className="flex h-7 items-center justify-between gap-3">
                <span className={`label ${p.featured ? "text-ink-2/80" : "text-shell"}`}>{p.label}</span>
                {"badge" in p && (
                  <span className="rounded-full bg-ink-2 px-3 py-1 text-[0.8125rem] font-medium text-shell">{p.badge}</span>
                )}
              </div>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-6xl font-medium tabular-nums tracking-tight md:text-7xl">{p.price}</span>
                <span className={p.featured ? "text-ink-2/80" : "text-white/70"}>{p.unit}</span>
              </p>
              <p className={`mt-3 text-sm ${p.featured ? "text-ink-2/80" : "text-mist"}`}>{p.note}</p>
              <ul className={`mt-6 space-y-3 border-t pt-6 text-[0.9375rem] ${p.featured ? "border-ink-2/15" : "border-white/10"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full ${p.featured ? "bg-ink-2/10 text-ink-2" : "bg-shell/15 text-shell"}`}
                    >
                      <CheckIcon className="size-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="min-h-8 flex-1" />
              <a
                href={p.href}
                {...external}
                className={`btn group w-full ${p.featured ? "bg-ink-2 text-white hover:bg-black" : "btn-light"}`}
              >
                {p.cta}
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          ))}

          {/* What the subscription gets you: the app every track runs in. */}
          <div
            data-reveal
            style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
            className="card grid border border-white/10 bg-[radial-gradient(120%_120%_at_100%_100%,#2a2724_0%,#131313_60%)] md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:grid-rows-[auto_1fr]"
          >
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-medium tracking-tight">{pricing.app.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist md:text-base">{pricing.app.body}</p>
            </div>
            <div className="relative aspect-[1200/1033] md:aspect-auto lg:aspect-[1200/1033]">
              <Image
                src={pricing.app.image}
                alt="The Bambu Training app showing a session and coach messages"
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                placeholder="blur"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
