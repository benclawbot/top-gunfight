import { createHash } from 'node:crypto'
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const sourceDir = process.argv[2]
if (!sourceDir) throw new Error('Usage: node scripts/pack-models.mjs /absolute/path/to/original-glb-files')
const chunkSize = 18 * 1024 * 1024
const outputDir = path.resolve('public/models')
const chunksDir = path.join(outputDir, 'chunks')
await mkdir(chunksDir, { recursive: true })
const names = (await readdir(sourceDir)).filter(name => name.toLowerCase().endsWith('.glb')).sort()
if (!names.length) throw new Error(`No GLB files found in ${sourceDir}`)
const manifest = { format: 'GLB', chunkSize, assets: [] }
for (const fileName of names) {
  const bytes = await readFile(path.join(sourceDir, fileName))
  const slug = fileName.replace(/\.glb$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const parts = []
  for (let start = 0, part = 0; start < bytes.length; start += chunkSize, part++) {
    const partName = `${slug}.part-${String(part + 1).padStart(2, '0')}`
    await writeFile(path.join(chunksDir, partName), bytes.subarray(start, Math.min(start + chunkSize, bytes.length)))
    parts.push(partName)
  }
  manifest.assets.push({ fileName, slug, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'), parts })
}
await writeFile(path.join(outputDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`Packed ${manifest.assets.length} original GLBs into ${manifest.assets.reduce((n, a) => n + a.parts.length, 0)} byte-identical delivery chunks.`)
