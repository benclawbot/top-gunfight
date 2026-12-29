import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {BAKED_SWISS_GLSL,BAKED_SWISS_COLOR} from '../src/baked-swiss-visual.js';
test('baked ortho patch is a visual material overlay, with soft edges and an off state',()=>{
 assert.match(BAKED_SWISS_GLSL,/bakedSwissStrength/);assert.match(BAKED_SWISS_COLOR,/if \(bakedSwissStrength > 0\.001\)/);assert.match(BAKED_SWISS_COLOR,/smoothstep/);assert.match(BAKED_SWISS_COLOR,/diffuseColor\.rgb=mix/);
});
test('the existing Swiss free-flight visual adapter alone owns the bake',()=>{
 const s=readFileSync('src/switzerland-view.js','utf8'),b=readFileSync('src/baked-swiss-visual.js','utf8'),photo=readFileSync('src/swiss-imagery.js','utf8');
 assert.ok(s.includes('bakedVisual.update(camera,prefs.mode===SWISS_FREE'));assert.ok(s.includes('groundPhotos(terrain,SWISSIMAGE_URL,device===\'mobile\',scanned,bakedVisual)'));
 assert.ok(b.includes('scene.add(group)'));assert.ok(!b.includes('terrain.group.add('));assert.ok(!b.includes("from './sim.js'"));assert.ok(photo.includes('baked?BAKED_SWISS_COLOR'));
 assert.ok(!readFileSync('dist/index.html','utf8').includes('href="scenic/flight.html'));
});
