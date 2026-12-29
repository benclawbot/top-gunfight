import { existsSync } from 'node:fs'
import { cp, mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const source = path.resolve('public')
const destination = path.resolve('dist')
await mkdir(destination, { recursive: true })
for (const entry of await readdir(source, { withFileTypes: true })) {
  await cp(path.join(source, entry.name), path.join(destination, entry.name), { recursive: true, force: true })
}
// Sites consumes the hosting manifest beside the static output in its upload
// archive. Keep it in dist so a clean build produces a deployable package.
if (existsSync('.openai/hosting.json')) await cp(path.resolve('.openai'), path.join(destination, '.openai'), { recursive: true, force: true })
const dracoSource = path.resolve('node_modules/three/examples/jsm/libs/draco/gltf')
const dracoDestination = path.join(destination, 'draco')
await mkdir(dracoDestination, { recursive: true })
for (const name of ['draco_decoder.js', 'draco_decoder.wasm', 'draco_wasm_wrapper.js']) {
  await cp(path.join(dracoSource, name), path.join(dracoDestination, name), { force: true })
}
