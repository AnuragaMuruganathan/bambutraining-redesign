import Image from "next/image";
import { testimonials, type Testimonial } from "@/content/site";
import { MarqueeToggle } from "./MarqueeToggle";

const half = Math.ceil(testimonials.length / 2);
const rows = [testimonials.slice(0, half), testimonials.slice(half)];
const countries = new Set(testimonials.map((t) => t.place)).size;

export function Testimonials() {
  return (
    <section id="testimonials" className="section overflow-hidden">
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 data-reveal className="h2">Don’t Take Our Word For It</h2>
            <p data-reveal className="mt-3 text-base text-mist md:text-lg">
              {testimonials.length} athletes, {countries} countries.
            </p>
          </div>
          <MarqueeToggle />
        </div>
      </div>

      <div className="mt-6 space-y-3 md:mt-8 md:space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="motion-reduce:overflow-x-auto">
            <ul
              className={`flex w-max gap-3 md:gap-4 ${r === 0 ? "animate-marquee" : "animate-marquee-rev"} hover:[animation-play-state:paused]`}
            >
              {[...row, ...row].map((t, i) => (
                <Card key={`${t.name}-${i}`} t={t} warm={(i + r) % 3 === 0} hidden={i >= row.length} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Card({ t, warm, hidden }: { t: Testimonial; warm: boolean; hidden: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className={`flex w-[290px] shrink-0 flex-col justify-between gap-5 rounded-[1.25rem] p-5 md:w-[360px] md:rounded-[1.5rem] md:p-6 ${
        warm ? "bg-sand text-ink-2" : "border border-white/10 bg-ink-3 text-white"
      }`}
    >
      <blockquote className={`text-[0.9375rem] leading-relaxed ${warm ? "text-ink-2/85" : "text-white/80"}`}>
        “{t.quote}”
      </blockquote>
      <div className="flex items-center gap-3">
        <Image src={t.image} alt="" width={40} height={40} sizes="40px" className="size-10 rounded-full object-cover" />
        <span className="text-sm leading-tight">
          <span className="block font-medium">{t.name}</span>
          <span className={warm ? "text-ink-2/80" : "text-mist"}>{t.place}</span>
        </span>
      </div>
    </li>
  );
}
