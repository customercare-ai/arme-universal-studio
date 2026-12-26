# ARME Universal Advanced Studio V10 — Level 10 Acceptance-Gated Release

## Start
1. Extract the ZIP.
2. Open `index.html` in Chrome or Edge.
3. For a local test, run `python -m http.server 8000` from the extracted folder and open `http://localhost:8000` (do not open the acceptance page directly with `file://`, because browser fetch restrictions can block its local checks).
4. Select **LEVEL 10 ACCEPTANCE** in the top navigation to open the release gate.
4. Run local package checks. These checks validate local files and configuration only.
5. Review `ARME_LEVEL10_ACCEPTANCE_STANDARD.json` before connecting any external provider.

## GitHub
Upload the complete extracted folder contents to the repository root. Keep `index.html`, `ARME_LEVEL10_ACCEPTANCE.html`, JSON files, `.github/workflows/`, `tests/`, `product-images/` and all other relative paths intact. GitHub Actions runs `npm test` on pushes and pull requests.

## Strict Level 10 policy
The Level 10 claim remains locked. It is not enough for a module to appear in the dashboard or for a manual checkbox to be ticked. Each integration needs live test evidence, positive and negative end-to-end command tests, security review and production QA sign-off.

## Current real capability boundaries
- Local poster composition and motion-poster workflow are retained from V6/V7.
- 3D GLB/GLTF preview is a local asset preview, not a production CAD/Blender/Unreal render farm.
- Social publishing is a local campaign planner/export, not a connected platform publisher.
- Analytics accepts imported CSV data; live platform analytics APIs are not connected.
- QA and approvals are browser-local rules/workflows, not server-enforced enterprise controls.
- AI image/video providers are not connected in this static package.

## Required integrations for full acceptance
1. AI image and video providers through a secure backend proxy.
2. CAD/3D asset pipeline and render workers (e.g. Blender/Unreal) with verified source geometry.
3. Official social platform APIs with OAuth authorization and permitted scopes.
4. Live analytics APIs and source reconciliation.
5. Backend authentication, role-based access, encrypted storage, secrets management and tamper-resistant audit logs.
6. Durable workflow queue, retries, idempotency, monitoring, backups and recovery.
7. Automated positive/negative end-to-end tests across India and USA workflows.
8. Independent security and production QA sign-off.

## Security
Never place API keys, OAuth tokens, passwords or private certificates in HTML, JSON committed to GitHub, or browser local storage. Use a server-side secrets manager and least-privilege permissions. GitHub Pages is a static hosting service and cannot safely host privileged API secrets.

## Local package test
Requires Node.js 20 or newer:
```bash
npm test
```


## V10 — Product Identity Synchronization
The active filtered product is the single source of truth for product details, Universal Filter context, poster prompts, poster rendering, video prompts, motion-poster recording, captions, live scripts, QA and VFX briefs. If filters exclude the current product, the first matching product becomes active; if there are no matches, selection is cleared. Poster/video generation includes identity guards to prevent stale-product output. Run `npm test` before release.
