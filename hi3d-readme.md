# CultureMY: Kampung Kita

Explore a fictional Malaysian heritage fair. Use WASD or the arrow keys to walk, drag the village view to turn the camera, and press E near a host. On touch screens, hold the on-screen arrows and drag the view to look. The village trail buttons offer shortcuts to each location.

Select a cultural object or its diamond label to inspect its 3D model. Drag the model or use its arrow keys to rotate it. Follow the activity button to paint a batik motif, decorate and launch a wau, play a simplified round of congkak, or trace a kolam. The four activity stamps are saved to this browser and site origin when storage is available. There is no account, database, or multiplayer.

## Run locally

Serve this project directory using any static HTTP server, then open `hi3d-index.html` from that server. For example, run `python -m http.server 8000` from the project root and open `http://localhost:8000/hi3d-index.html`. Opening the file directly from disk may block the JavaScript modules.

The project needs a WebGL-capable browser for 3D. The village, exhibits, and workshop code are bundled locally. Cultural reference links are optional and require internet access. Detail panels load their photo-based Hi3D models on demand; the walkable village uses lightweight assets, including a smaller version of the Hi3D congkak board. These are interpretations, not scans or exact reproductions. Three.js r170, its matching glTF loader modules, and their license are in `vendor/`.

For team development, run `node --test` from this directory with Node.js 24; no package install or build is needed. Start with the [project architecture and contribution guide](hi3d-architecture.md) and the [3D asset plan](hi3d-asset-plan.md). To put the source on GitHub, use the contents of this directory as the repository root, including `.github/`. Do not commit the enclosing workspace or its temporary files. CI is included but is not a deployment configuration.
