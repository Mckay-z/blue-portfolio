import { useMemo, useState } from 'react'
import { categories, projects } from '../data/projects'
import { useTitle } from '../router'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import Ticker from '../components/Ticker'

export default function Projects() {
  useTitle('Projects | Makafui Ametepeh')
  // Only show filter buttons for categories that have at least one project
  const visibleCats = useMemo(() => categories.filter((c) => projects.some((p) => p.category === c.id)), [])

  // /projects?category=web opens with that filter on
  const [filter, setFilterState] = useState(() => {
    const c = new URLSearchParams(window.location.search).get('category')
    return visibleCats.some((v) => v.id === c) ? c : 'all'
  })
  const setFilter = (id) => {
    setFilterState(id)
    window.history.replaceState(null, '', id === 'all' ? '/projects' : `/projects?category=${id}`)
  }
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <section aria-labelledby="projects-title" className="px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h1 id="projects-title" className="text-[clamp(3.5rem,14vw,10rem)]">Projects</h1>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 sm:justify-end">
            {[{ id: 'all', label: 'All' }, ...visibleCats].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  filter === c.id ? 'bg-pill text-on-pill' : 'bg-surface text-ink hover:bg-line'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-muted" role="status">{list.length} {list.length === 1 ? 'project' : 'projects'}</p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.title}><Reveal><ProjectCard project={p} /></Reveal></li>
          ))}
        </ul>
      </section>
      <Ticker />
    </>
  )
}
