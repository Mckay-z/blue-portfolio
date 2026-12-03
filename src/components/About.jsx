import { site } from '../data/site'
import { isTodo } from '../lib'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="rule">
      <Reveal className="px-5 py-16 sm:px-8 sm:py-24">
        <h2 id="about-title" className="text-center text-[clamp(3.5rem,13vw,9rem)]">About me</h2>

        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className={`text-xl sm:text-2xl ${isTodo(site.bio) ? 'italic text-muted' : ''}`}>{site.bio}</p>
          <a href={site.resume} download className="pill mt-8">Download resume <span className="dot" aria-hidden="true" /></a>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {Object.entries(site.skills).map(([group, items]) => (
            <div key={group} className="bg-bg">
              <h3 className="bg-surface px-6 py-4 text-2xl">{group}</h3>
              <ul className="flex flex-wrap gap-2 p-6">
                {items.map((s) => (
                  <li key={s} className="rounded-full border border-line px-4 py-2 text-sm font-medium">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
