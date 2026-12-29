// A cosmetic layer's depth budget counts all hierarchy links, not just models.
// Mobile previously capped building links before the model leaves. Keep the
// desktop structural cap on both profiles, while retaining coarse mobile SSE
// and the existing frustum, queue, cache and fade limits.
export const sceneryDetailProfile=mobile=>Object.freeze({
 building:Object.freeze({errorTarget:mobile?6:2.35,maxDepth:16}),
 vegetation:Object.freeze({errorTarget:mobile?8:3.8,maxDepth:16}),
})
