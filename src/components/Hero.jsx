import { site } from '../data/site'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-5 pb-16 pt-16 text-center sm:px-8 sm:pb-24 sm:pt-24">
      <p className="mx-auto inline-block rounded-full bg-surface px-4 py-2 font-display text-lg font-bold uppercase tracking-wide">
        Hi, I&rsquo;m {site.name.split(' ')[0]}
      </p>
      <h1 id="hero-title" className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[clamp(3.6rem,17vw,9.5rem)]">
        <span>Designer</span>
        <span aria-hidden="true" className="grid aspect-square w-[.7em] place-items-center rounded-full border-2 border-dashed border-accent p-[.06em]">
          <span className="grid h-full w-full place-items-center rounded-full bg-accent text-[.4em] text-on-accent">&#10022;</span>
        </span>
        <span>Developer</span>
      </h1>
      <p className="mx-auto mt-8 max-w-xl text-lg text-muted sm:text-xl">
        {site.role}. {site.tagline}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#work" className="pill pill-accent">View work <span className="dot" aria-hidden="true" /></a>
        <a href="#contact" className="pill">Contact <span className="dot" aria-hidden="true" /></a>
      </div>
    </section>
  )
}
