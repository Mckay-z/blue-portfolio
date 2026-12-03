import { site } from '../data/site'

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Hello Makafui')}`

// Big scrolling "Start a project" strip. It stops moving for visitors who prefer reduced motion.
export default function Ticker() {
  const item = (
    <span className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
      <span>Start a project</span>
      <span aria-hidden="true" className="grid h-[.8em] w-[.8em] place-items-center rounded-full bg-pill text-[.45em] text-on-pill">&#8599;</span>
    </span>
  )
  return (
    <a href={mailto} className="rule block overflow-hidden py-6 font-display text-[clamp(3.5rem,12vw,9rem)] font-extrabold uppercase leading-none sm:py-10">
      <span className="marquee-track">
        <span className="flex">{item}{item}{item}</span>
        <span className="flex" aria-hidden="true">{item}{item}{item}</span>
      </span>
    </a>
  )
}
