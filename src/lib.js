import manifest from './data/manifest.json'

export const fileOf = (item) => (typeof item === 'string' ? item : item.file)

// The files a project shows: its `images` list, or every image in its folder.
export function filesOf(p) {
  if (p.images) return p.images
  const prefix = `${p.folder}/`
  return Object.keys(manifest)
    .filter((k) => k.startsWith(prefix) && !k.slice(prefix.length).includes('/'))
    .map((k) => k.slice(prefix.length))
}

// Everything the <img> tag needs for one design file.
export function imageProps(folder, item, alt, sizes) {
  const m = manifest[`${folder}/${fileOf(item)}`]
  if (!m) return null
  const srcSet = m.sizes.map((s) => `/work/${m.id}-${s.w}.webp ${s.w}w`).join(', ')
  const mid = m.sizes[Math.min(1, m.sizes.length - 1)]
  return {
    src: `/work/${m.id}-${mid.w}.webp`,
    srcSet,
    sizes,
    width: m.width,
    height: m.height,
    alt: (typeof item === 'object' && item.alt) || alt,
    loading: 'lazy',
    decoding: 'async',
  }
}

// URL name for a project: its `slug` field, or its title in lower case with dashes.
export const slugOf = (p) => p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const isTodo =(s) => typeof s === 'string' && s.startsWith('TODO')
