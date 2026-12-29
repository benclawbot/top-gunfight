# V32 decorative loading

The asset provider root responses were reachable (HTTP 200 with permissive CORS), but the existing building data uses nested, contentless ADD containers feeding B3DM leaves. No model files or geographic detail were downloaded for the investigation. Generic model traversal can stop at an empty container when the parent error is small. It then reports no busy work even though the visible model never loaded.

The structural plugin affects only contentless containers that have children in the existing decorative building layer; it leaves renderable models, placement, world geometry, visibility range, and memory/network/parse budgets untouched. The screen-space error sentinel is not a physical dimension. Empty/offscreen regions can still settle. The initial visual gate also now treats decorative load failures as failures, with the existing Retry/Return options available, instead of opening on an incomplete model layer.

The generic synthetic B3DM test uses the actual TilesRenderer and an invented box mesh. V31 requested/rendered 0 models; V32 requested/rendered 1, while empty and out-of-view fixture cases stayed at zero. This is **not** proof of live Swiss geographic coverage or performance. No new geographical datasets or precision, navigation, combat, aircraft or gameplay features were added.

The original canopy and bark atlas is baked deterministically, embedded, mipmapped and uploaded at construction. Existing terrain/imagery/geometry stream remains unchanged and the full map is not baked into the web build. Initial readiness and GPU fence still precede exposure. Native visual fixture only: see foliage material notes.
