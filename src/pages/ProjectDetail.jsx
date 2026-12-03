import { categories, projects } from '../data/projects'
import { fileOf, filesOf, imageProps, isTodo, slugOf } from '../lib'
import { Link, useTitle } from '../router'
import ProjectCard from '../components/ProjectCard'
import Ticker from '../components/Ticker'

function Cell({ label, children }) {
  return (
    <div className="p-5 sm:p-6">
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
      <dd className={`mt-1.5 ${isTodo(children) ? 'italic text-muted' : ''}`}>{children}</dd>
    </div>
  )
}

export function NotFound() {
  useTitle('Page not found | Makafui Ametepeh')
  return (
    <section className="px-5 py-28 text-center sm:px-8">
      <h1 className="text-[clamp(3.5rem,14vw,9rem)]">Not found</h1>
      <p className="mt-6 text-lg text-muted">That page doesn&rsquo;t exist.</p>
      <Link to="/projects" className="pill mt-8">All projects <span className="dot" aria-hidden="true" /></Link>
    </section>
  )
}

export default function ProjectDetail({ slug }) {
  const index = projects.findIndex((p) => slugOf(p) === slug)
  const p = projects[index]
  useTitle(p ? `${p.title} | Makafui Ametepeh` : 'Project not found | Makafui Ametepeh')
  if (!p) return <NotFound />

  const files = filesOf(p)
  const cover = p.cover ?? files[0]
  const gallery = files.filter((f) => fileOf(f) !== fileOf(cover))
  const cat = categories.find((c) => c.id === p.category)?.label
  const tall = p.category === 'web' // website screenshots read best one per row
  // Other projects in the same category, starting after this one and wrapping around
  const after = [...projects.slice(index + 1), ...projects.slice(0, index)]
  const more = after.filter((x) => x.category === p.category).slice(0, 3)

  const hero = imageProps(p.folder, cover, `${p.title}, cover image`, '(min-width:1024px) 640px, 94vw')
  const gallerySizes = tall ? '(min-width:1360px) 1280px, 94vw' : '(min-width:1024px) 420px, 46vw'

  return (
    <>
      <article aria-labelledby="project-title">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col items-start px-5 pb-10 pt-10 sm:px-8 sm:pt-14 lg:pb-16">
            <Link to="/projects" className="rounded-full bg-surface px-4 py-2 text-sm font-semibold hover:bg-line">
              <span aria-hidden="true">&larr; </span>Back
            </Link>
            <h1 id="project-title" className="mt-10 text-[clamp(3.5rem,11vw,8rem)]">{p.title}</h1>
            <p className={`mt-6 max-w-md text-lg ${isTodo(p.description) ? 'italic' : ''} text-muted`}>{p.description}</p>
            {p.link && (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="pill mt-8">
                Live site <span className="dot" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="px-5 pb-10 sm:px-8 lg:pt-14 lg:pb-16">
            {hero && (
              <img
                {...hero}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-3xl bg-surface object-cover object-top shadow-[0_18px_40px_-20px_rgb(0_0_0/.35)] lg:aspect-[5/4]"
              />
            )}
          </div>
        </div>

        <dl className="rule grid sm:grid-cols-2 sm:divide-x sm:divide-line lg:grid-cols-4">
          <Cell label="Category">{cat}</Cell>
          <Cell label="My role">{p.role}</Cell>
          <Cell label="Tools">{p.tools.join(', ')}</Cell>
          <Cell label="Images">{String(files.length)}</Cell>
        </dl>

        {gallery.length > 0 && (
          <div className="rule px-5 py-12 sm:px-8 sm:py-16">
            <h2 className="sr-only">Project images</h2>
            <ul className={tall ? 'space-y-5' : 'grid grid-cols-2 items-start gap-5 lg:grid-cols-3'}>
              {gallery.map((f, i) => {
                const img = imageProps(p.folder, f, `${p.title}, image ${i + 2} of ${files.length}`, gallerySizes)
                return (
                  img && (
                    <li key={fileOf(f)}>
                      <img {...img} className="h-auto w-full rounded-2xl bg-surface shadow-[0_18px_40px_-24px_rgb(0_0_0/.35)]" />
                    </li>
                  )
                )
              })}
            </ul>
          </div>
        )}
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="rule px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="more-title" className="text-[clamp(3rem,10vw,7rem)]">More in {cat}</h2>
            <Link to={`/projects?category=${p.category}`} className="pill self-start sm:self-auto">
              View all {cat} <span className="dot" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => <li key={m.title}><ProjectCard project={m} /></li>)}
          </ul>
        </section>
      )}
      <Ticker />
    </>
  )
}
