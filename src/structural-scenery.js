/**
 * A visual tileset may have ADD container nodes without a drawable parent.
 * A pixel-error threshold cannot replace those nodes because no model exists
 * there. Give only such empty containers a conservative positive error so
 * traversal reaches the existing drawable leaves. Actual mesh LOD, bounds,
 * coordinates, view range, and geometry are never changed.
 */
const STRUCTURAL_ONLY_ERROR=1e8
export function installStructuralScenery(tiles){
 tiles.registerPlugin({
  name:'STRUCTURAL_SCENERY_CONTAINERS',
  preprocessNode(tile){
   if(!tile.internal?.hasContent&&tile.children?.length){
    tile.geometricError=Math.max(Number.isFinite(tile.geometricError)?tile.geometricError:0,STRUCTURAL_ONLY_ERROR)
   }
  }
 })
}
