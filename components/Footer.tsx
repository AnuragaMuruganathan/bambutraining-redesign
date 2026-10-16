import Image from "next/image";
import { footerLinks, social } from "@/content/site";
import logoPrimary from "@/assets/brand/logo-primary.webp";

// Evaluated when the static page is built, which happens on every deploy.
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[radial-gradient(90%_140%_at_70%_0%,#2a2219_0%,#15120f_45%,#0c0a08_100%)]">
      <div aria-hidden="true" className="absolute right-[15%] top-0 -z-10 h-24 w-1/2 bg-shell/5 blur-3xl" />

      <div className="container-x relative pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-12 md:pt-14">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
          <a href="#top" aria-label="Back to top">
            <Image src={logoPrimary} alt="Bambu Training" width={130} className="h-auto w-[100px] md:w-[110px]" />
          </a>

          <ul className="grid grid-cols-2 justify-items-center gap-x-2 font-[family-name:var(--font-soleil)] text-sm text-white/90 sm:flex sm:flex-wrap sm:justify-center">
            {footerLinks.map((l, i) => (
              <li key={l.label} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="hidden h-4 w-px bg-white/25 sm:block" />}
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener", "aria-describedby": "new-tab" } : {})}
                  className="inline-flex min-h-11 items-center whitespace-nowrap px-3 transition-colors hover:text-shell sm:px-4 lg:px-5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-2.5">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener", "aria-describedby": "new-tab" } : {})}
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-colors hover:border-shell/50 hover:bg-white/10"
                >
                  {/* Original brand icons are black; invert them for the dark footer. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" width={18} height={18} className="size-[18px] invert" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-shell/20 pt-5 text-center text-sm text-white/70">
          © {year} Bambu Training
        </div>
      </div>
    </footer>
  );
}
