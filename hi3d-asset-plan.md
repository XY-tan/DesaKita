# 3D asset plan

The prototype already has procedural 3D shapes for all nine exhibits, the village, and characters. No new GLB files were generated in this refactor. Do not ask the art team to replace the whole village before testing one asset end to end.

| Order | Assets | Why |
| --- | --- | --- |
| First | Wau bulan | One hero asset tests the full path: in-world placement, inspectable model, existing hotspot and workshop, and browser load time. |
| Next | Congkak board, ketupat, lion dance costume | These are recognizable objects whose silhouettes and material details matter. Keep the performance rig a separate task from a static lion exhibit model. |
| Then | Batik sample, kolam display, murukku, red lantern, ang pau | Use a documented reference for each. Some flat subjects benefit more from artwork or texture work than a mesh-generation pass. |
| Later | Standalone buildings, props and characters as needed | Replace visual meshes independently of gameplay collision. New avatars or movable performers need their own animation checks. |

## Acceptance for the first asset PR

- Record the chosen reference, permission or source attribution, and visual criteria. Keep editable source separately from the web export. Use one predictably named GLB per approved object; keep the exhibit ID and hotspot unchanged.
- Add a pinned, locally bundled glTF loader on the first integration PR. Use a relative path and a self-contained GLB with embedded textures; verify the runtime requests and visual result. Reuse the resulting loading setup for later assets. Keep the procedural working model until the replacement is verified.
- Agree on orientation, real-world scale, and origin before integrating. Test the world view and inspect panel, including mobile viewport and a cache-disabled load. Re-test the existing activity without redesigning it.
- Keep art changes as small PRs. Measure download size before deciding on file budgets or Git LFS; do not assume that every binary requires LFS. No asset generation fees are authorized by this document.
