import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
test('coarse continuous civilian scenery is an independently loadable local asset',()=>{
 const dir='public/scenic/',m=JSON.parse(readFileSync(dir+'national.json','utf8'));assert.equal(m.cell,800);assert.ok(m.cols>=480&&m.rows>=300);
 const b=gunzipSync(readFileSync(dir+'national-height.u16.gz'));assert.equal(b.length,m.cols*m.rows*2);
 assert.ok(statSync(dir+'national-aerial.webp').size>100000);
 const a=JSON.parse(readFileSync(dir+'flight-anchors.json','utf8'));const c=JSON.parse(readFileSync(dir+'regions.json','utf8'));
 assert.equal(Object.keys(a).length,c.regions.length);for(const r of c.regions)assert.ok(a[r.id].every(Number.isFinite));
});
test('standalone flight prototype routes back to the original game',()=>{
 const main=readFileSync('dist/index.html','utf8'),html=readFileSync('public/scenic/flight.html','utf8');
 assert.ok(!main.includes('href="scenic/flight.html'));assert.ok(html.includes('url=../?v=38'));assert.ok(main.includes('game.js?v=38'));
});
