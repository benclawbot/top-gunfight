// A cosmetic layer's depth budget counts all hierarchy links, not just models.
// Mobile previously capped building links before the model leaves. Keep the
// mobile structural cap: desktop can traverse deeper decorative hierarchy
// links, with drawable LOD error and frustum unchanged.
export const sceneryDetailProfile=mobile=>Object.freeze({
 building:Object.freeze({errorTarget:mobile?6:2.35,maxDepth:mobile?16:24}),
 vegetation:Object.freeze({errorTarget:mobile?8:3.8,maxDepth:16}),
})
