import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {createHash} from 'node:crypto'
const read=p=>readFileSync(new URL('../'+p,import.meta.url))
test('60-mode optical swell has bounded signed slopes, time evolution and finite dispersion approximation',()=>{
 const data=read('dist/ocean-spectral.bin'),report=JSON.parse(read('docs/ocean-spectral-bake.json'))
 assert.equal(data.length,48*48*32*3);assert.equal(report.components,60)
 assert.equal(new Set(report.modes.map(m=>m.wave.join(','))).size,60)
 assert.ok(report.max_dispersion_error_pct<15);assert.ok(Math.abs(report.slope_rms-.14)<.001)
 const stride=48*48*3;let moved=0,sx=0
 for(let i=0;i<stride;i+=3){if(Math.abs(data[i]-data[i+stride])>4)moved++;sx+=(data[i]-127.5)**2}
 assert.ok(moved>1000);assert.ok(sx>10000)
})
test('cliff material and elevation shading bake ship locally; original height collision bytes remain unchanged',()=>{
 assert.equal(createHash('sha256').update(read('dist/height.bin')).digest('hex'),'487578c557a6017096a2f7b54a997f4f3a05a72a982a2c5bee12fc14a40a49cf')
 for(const f of ['dist/cliff.webp','dist/cliff-normal.webp'])assert.equal(read(f).subarray(8,12).toString(),'WEBP')
 assert.ok(read('dist/cliff.webp').length+read('dist/cliff-normal.webp').length<150000)
 assert.ok(read('dist/albedo.webp').length<737092)
})
