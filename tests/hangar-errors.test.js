import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

test('hangar alerts are scoped to game script failures, independent of browser extensions',()=>{
 const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
 const setup=html.match(/<script>\s*\{\s*const bundle=[\s\S]*?<\/script>/)?.[0]
 assert.ok(setup)
 const window=new EventTarget()
 const bundle=new EventTarget()
 bundle.src='https://game.example/game.js?v=50'
 const message={textContent:''}
 const dismiss={}
 const banner={hidden:true,querySelector:selector=>selector==='span'?message:dismiss}
 const document={getElementById:id=>id==='gameBundle'?bundle:banner}
 runInNewContext(setup.slice(8,-9),{window,document})
 const rejected=Object.assign(new Event('unhandledrejection'),{
  reason:{code:4900,message:'The provider is disconnected from all chains.'}
 })
 window.dispatchEvent(rejected)
 assert.equal(banner.hidden,true)
 window.dispatchEvent(Object.assign(new Event('error'),{
  message:rejected.reason.message,filename:'chrome-extension://example/inpage.js'
 }))
 assert.equal(banner.hidden,true)
 window.dispatchEvent(Object.assign(new Event('error'),{
  message:'Cannot initialize renderer',filename:bundle.src
 }))
 assert.equal(banner.hidden,false)
 assert.match(message.textContent,/flight engine/)
 dismiss.onclick()
 assert.equal(banner.hidden,true)
 bundle.dispatchEvent(new Event('error'))
 assert.equal(banner.hidden,false)
})
