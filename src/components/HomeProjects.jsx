import { useRef } from 'react'
import { projects } from '../data/projects'
import { Link } from '../router'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'

const MAX = 6 // how many projects the home page row shows (the first ones in projects.js)

export default function HomeProjects() {
  const row = useRef(null)
  const scroll = (dir) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.current.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
  }
  const arrow = 'grid h-11 w-11 place-items-center rounded-full bg-surface text-lg font-semibold transition-colors hover:bg-line'

  return (
    <section id="work" aria-labelledby="work-title" className="rule">
      <div className="py-16 sm:py-24">
        <Reveal className="flex flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <h2 id="work-title" className="text-[clamp(3.5rem,13vw,9rem)]">Projects</h2>
          <Link to="/projects" className="pill self-start sm:self-auto">View all projects <span className="dot" aria-hidden="true" /></Link>
        </Reveal>

        <ul
          ref={row}
          aria-label="Selected projects, scroll sideways"
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
        >
          {projects.slice(0, MAX).map((p) => (
            <li key={p.title} className="w-[78vw] max-w-[380px] shrink-0 snap-start scroll-ml-5 sm:w-[380px] sm:scroll-ml-8">
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>

        <div className="mt-4 flex gap-2 px-5 sm:px-8">
          <button type="button" className={arrow} onClick={() => scroll(-1)} aria-label="Previous projects"><span aria-hidden="true">&larr;</span></button>
          <button type="button" className={arrow} onClick={() => scroll(1)} aria-label="Next projects"><span aria-hidden="true">&rarr;</span></button>
        </div>
      </div>
    </section>
  )
}
