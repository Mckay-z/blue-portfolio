import { categories } from '../data/projects'
import { filesOf, imageProps, slugOf } from '../lib'
import { Link } from '../router'

const SIZES = '(min-width:1024px) 400px, (min-width:640px) 45vw, 80vw'

export default function ProjectCard({ project: p }) {
  const files = filesOf(p)
  const img = imageProps(p.folder, p.cover ?? files[0], `${p.title}, cover image`, SIZES)
  const cat = categories.find((c) => c.id === p.category)?.label
  return (
    <Link
      to={`/projects/${slugOf(p)}`}
      aria-label={`Open project: ${p.title}`}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-surface shadow-[0_18px_40px_-20px_rgb(0_0_0/.35)]"
    >
      {img && <img {...img} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />}
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 pt-20 text-white">
        <span>
          <span className="block font-display text-3xl font-bold uppercase leading-none">{p.title}</span>
          <span className="mt-1 block text-sm text-white/85">{cat}{files.length > 1 ? ` · ${files.length} images` : ''}</span>
        </span>
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black transition-transform group-hover:translate-x-1">&rarr;</span>
      </span>
    </Link>
  )
}
