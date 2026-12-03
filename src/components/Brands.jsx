import Reveal from './Reveal'

const brands = ['MTN TV Plus', 'Glo TV', 'Afriplay', 'Rootz FC', 'Bechem United FC', 'Black in Rehab']

function Names() {
  return brands.map((b) => (
    <li key={b} className="flex shrink-0 items-center gap-8 pr-8 font-display text-4xl font-extrabold uppercase leading-none sm:gap-12 sm:pr-12 sm:text-6xl">
      <span>{b}</span>
      <span aria-hidden="true" className="text-[.5em] text-accent-text">&#10022;</span>
    </li>
  ))
}

export default function Brands() {
  return (
    <section id="brands" aria-labelledby="brands-title" className="rule">
      <div className="py-12 sm:py-16">
        <Reveal>
          <h2 id="brands-title" className="text-center font-body text-base font-semibold normal-case tracking-normal sm:text-lg">
            Brands I’ve worked with
          </h2>
        </Reveal>
        <div className="brands-marquee mt-10 overflow-hidden">
          <div className="brands-track">
            <ul className="flex"><Names /></ul>
            <ul className="flex" aria-hidden="true"><Names /></ul>
          </div>
        </div>
      </div>
    </section>
  )
}
