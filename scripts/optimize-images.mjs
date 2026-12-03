// Reads src/data/projects.js, then makes web-sized WebP copies of every image it lists.
// Output: public/work/*.webp and src/data/manifest.json. Runs before `dev` and `build`.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { pathToFileURL, fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const designs = path.join(root, 'designs')
const outDir = path.join(root, 'public', 'work')
const manifestPath = path.join(root, 'src', 'data', 'manifest.json')
const WIDTHS = [480, 960, 1600]
const IMG = /\.(jpe?g|png|webp)$/i

const { projects } = await import(pathToFileURL(path.join(root, 'src/data/projects.js')).href)

fs.mkdirSync(outDir, { recursive: true })
const manifest = {}
const wanted = new Set()
let made = 0

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)

for (const p of projects) {
  const dir = path.join(designs, p.folder)
  if (!fs.existsSync(dir)) {
    console.warn(`[images] Missing folder for "${p.title}": designs/${p.folder}`)
    continue
  }
  const files = p.images
    ? p.images.map((i) => (typeof i === 'string' ? i : i.file))
    : fs.readdirSync(dir).filter((f) => IMG.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

  for (const file of files) {
    const key = `${p.folder}/${file}`
    if (manifest[key]) continue
    const src = path.join(dir, file)
    if (!fs.existsSync(src)) {
      console.warn(`[images] Missing file: designs/${key}`)
      continue
    }
    const id = `${slug(p.folder)}-${slug(path.parse(file).name)}-${crypto.createHash('md5').update(key).digest('hex').slice(0, 5)}`
    const meta = await sharp(src).metadata()
    const srcMtime = fs.statSync(src).mtimeMs
    const widths = WIDTHS.filter((w) => w < meta.width)
    if (!widths.includes(meta.width) && meta.width <= WIDTHS.at(-1)) widths.push(meta.width)
    if (!widths.length) widths.push(meta.width)

    let fullW = 0, fullH = 0
    for (const w of widths) {
      const out = path.join(outDir, `${id}-${w}.webp`)
      wanted.add(path.basename(out))
      const fresh = fs.existsSync(out) && fs.statSync(out).mtimeMs > srcMtime
      let info
      if (fresh) {
        info = await sharp(out).metadata()
      } else {
        const res = await sharp(src)
          .rotate()
          .resize({ width: w, height: 16000, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 78, effort: 5 })
          .toFile(out)
        info = res
        made++
      }
      fullW = info.width
      fullH = info.height
      ;(manifest[key] ??= { id, sizes: [] }).sizes.push({ w: info.width, h: info.height })
    }
    manifest[key].width = fullW
    manifest[key].height = fullH
  }
}

// Remove generated files that no project uses any more
for (const f of fs.readdirSync(outDir)) if (f.endsWith('.webp') && !wanted.has(f)) fs.rmSync(path.join(outDir, f))

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1))

// Open Graph share image (1200x630), made from the cover of the first flyer project
const og = path.join(root, 'public', 'og.jpg')
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#ffffff"/><rect x="0" y="0" width="16" height="630" fill="#0e7490"/>
<text x="80" y="290" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="700" fill="#141413">Makafui Ametepeh</text>
<text x="80" y="360" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#55554f">Graphic Designer, UI/UX Designer</text>
<text x="80" y="408" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#55554f">and Front-End Developer</text>
<text x="80" y="540" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#0e7490">Accra, Ghana</text></svg>`
if (!fs.existsSync(og)) await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(og)

console.log(`[images] ${Object.keys(manifest).length} images ready (${made} files generated)`)
