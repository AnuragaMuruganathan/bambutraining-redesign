import Image from "next/image";
import { successStory } from "@/content/site";
import { QuoteIcon } from "./icons";

export function SuccessStory() {
  return (
    <section id="stories" className="section">
      <div className="container-x grid gap-3 md:grid-cols-12 md:gap-4">
        <div data-reveal className="card aspect-[4/3] sm:aspect-[16/10] md:col-span-5 md:aspect-auto md:min-h-[480px] lg:col-span-4">
          <Image
            src={successStory.image}
            alt="Kathrine Rento flexing in the gym"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            placeholder="blur"
            className="object-cover object-[center_15%]"
          />
        </div>

        <figure
          data-reveal
          className="card flex flex-col justify-between gap-8 bg-sand p-6 text-ink-2 md:col-span-7 md:p-10 lg:col-span-8 lg:p-14"
        >
          <QuoteIcon className="size-10 text-ink-2/40 md:size-14" />
          <blockquote>
            <p className="headline text-[2rem] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">“{successStory.quote}”</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2/80 md:text-lg">{successStory.body}</p>
          </blockquote>
          <figcaption className="border-t border-ink-2/15 pt-5 leading-tight">
            <span className="block font-medium">{successStory.author}</span>
            <span className="text-sm text-ink-2/80">{successStory.place}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
