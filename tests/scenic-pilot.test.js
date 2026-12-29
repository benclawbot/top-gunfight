import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
const dir='public/scenic';
const data=JSON.parse(readFileSync(dir+'/scene.json','utf8'));
test('baked rural terrain, building and canopy records have valid local coordinates',()=>{
  assert.equal(data.schema,1);assert.equal(data.span,1000);assert.equal(data.grid,201);
  assert.equal(readFileSync(dir+'/ground.u16').length,2*data.grid**2);
  assert.ok(data.sourcePoints>30e6);assert.ok(data.buildingPoints>0);assert.ok(data.vegetationPoints>0);
  assert.ok(data.houses.length>100);assert.ok(data.trees.length>1000);
  for(const a of [...data.houses,...data.trees]){assert.ok(a.every(Number.isFinite));assert.ok(a[0]>=0&&a[0]<=1000&&a[1]>=0&&a[1]<=1000)}
  for(const a of data.houses)assert.ok(a[3]>0&&a[4]>0&&a[6]>a[5]);
});
test('scenic runtime is separate from the game and needs only modest local assets',()=>{
  const src=readFileSync('src/scenic-view.js','utf8');assert.deepEqual([...src.matchAll(/from\s+['"]([^'"]+)/g)].map(m=>m[1]),['three','three/examples/jsm/controls/OrbitControls.js']);
  const html=readFileSync(dir+'/index.html','utf8');assert.ok(html.includes('scenic.js'));assert.ok(!html.includes('game.js'));assert.ok(html.includes('© swisstopo'));
  const size=readdirSync(dir).reduce((n,f)=>n+statSync(dir+'/'+f).size,0);assert.ok(size<8e6);
  assert.ok(readFileSync('dist/index.html','utf8').includes('href="scenic/index.html?v=35"'));
});
