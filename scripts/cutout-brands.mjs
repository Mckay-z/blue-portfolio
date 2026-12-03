// Turns the near-white background of each brand logo into transparency (flood fill from the edges).
import sharp from 'sharp'
import { readdirSync, mkdirSync } from 'node:fs'
const src = 'public/brands/raw', out = 'public/brands'
mkdirSync(out, { recursive: true })
const T = 238 // pixels lighter than this count as background
for (const f of readdirSync(src)) {
  if (/^mtn/.test(f)) { await sharp(`${src}/${f}`).trim({ threshold: 10 }).png().toFile(`${out}/${f.replace(/\.\w+$/, '.png')}`); continue }
  const { data, info } = await sharp(`${src}/${f}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const bg = new Uint8Array(w * h), stack = []
  const light = (i) => data[i * 4] > T && data[i * 4 + 1] > T && data[i * 4 + 2] > T
  const push = (i) => { if (!bg[i] && light(i)) { bg[i] = 1; stack.push(i) } }
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x) }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1) }
  while (stack.length) {
    const i = stack.pop(), x = i % w, y = (i / w) | 0
    if (x > 0) push(i - 1); if (x < w - 1) push(i + 1); if (y > 0) push(i - w); if (y < h - 1) push(i + w)
  }
  for (let i = 0; i < w * h; i++) if (bg[i]) data[i * 4 + 3] = 0
  await sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim().png().toFile(`${out}/${f.replace(/\.\w+$/, '.png')}`)
}
