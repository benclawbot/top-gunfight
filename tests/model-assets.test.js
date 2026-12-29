import { existsSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve('public/models')
const manifest = JSON.parse(await readFile(path.join(root, 'manifest.json'), 'utf8'))

test('supplied GLBs are byte-preserving delivery packages within the static asset limit', {skip: !existsSync(path.join(root, 'chunks')) && !existsSync('.openai/hosting.json') && 'Optional model pack absent'}, async () => {
  assert.equal(manifest.format, 'GLB')
  assert.equal(manifest.assets.length, 10)
  const allParts = new Set(await readdir(path.join(root, 'chunks')))
  for (const asset of manifest.assets) {
    const chunks = await Promise.all(asset.parts.map(async name => {
      assert.ok(allParts.has(name), `${name} is in the delivery pack`)
      const file = path.join(root, 'chunks', name)
      const info = await stat(file)
      assert.ok(info.size <= 25 * 1024 * 1024, `${name} stays under the static host per-file limit`)
      return readFile(file)
    }))
    const joined = Buffer.concat(chunks)
    assert.equal(joined.length, asset.bytes, `${asset.fileName} byte count is intact`)
    assert.equal(createHash('sha256').update(joined).digest('hex'), asset.sha256, `${asset.fileName} hash is intact`)
  }
})
