# ARME Universal Advanced Creative & Product Engineering Studio V8

## What's new in V8
This release extends V7.1 with three engineering hubs:
1. **3D CAD / CGI / VFX** — local GLB/GLTF preview using a genuine uploaded model, a 3D asset manifest, and an exportable Blender/Unreal/VFX render-job JSON brief.
2. **Social Publishing / Analytics** — local campaign queue, downloadable JSON, calendar ICS export, and analytics CSV import/summary.
3. **Enterprise QA / Security** — rule-based product QA, local human approval workflow, browser-local audit log, and a security readiness report.

## Start locally
Open `index.html` in a current desktop browser. The original catalogue and existing V7.1 features remain available. Select a product first, then use the new navigation tabs.

## GitHub Pages
Upload the complete extracted folder contents to the repository root. Keep `index.html`, all JSON/MD/TXT files, `product-images/`, and `reference-guides/` in their relative locations. Enable GitHub Pages from the `main` branch and `/ (root)`.

## Important capability boundaries
- 3D preview displays an uploaded real GLB/GLTF asset. It does not create CAD geometry, validate dimensions, or prove that the uploaded model matches the physical product.
- CGI/VFX builder creates a render-job brief. Blender/Unreal rendering must be run by the relevant application or a separately deployed render worker.
- Campaign scheduling is a local planning/export workflow. Direct social publishing is NOT connected. It requires official platform API access, OAuth authorization, and a secure backend.
- Analytics are calculated from a CSV the user uploads. There is no live platform analytics connection.
- Product QA is a local rule-based checklist, not visual AI inspection, independent engineering verification, or certification.
- Approval and audit events are stored in the browser only. They are not tamper-proof or shared across users.
- Enterprise authentication, role-based access, encrypted server storage, OAuth token vault, secure upload scanning, server audit logs, backups, and penetration testing still require production backend implementation.

## Security
Never place platform passwords, API secrets, OAuth tokens, or private keys in `index.html`, public JSON, or GitHub. Use a server-side secret manager and backend OAuth flow.

## Files
- `index.html` — main studio
- `ARME_ENGINEERING_MODULES_V8.json` — module capability registry
- `ARME_UNIVERSAL_ADVANCED_FILTER_V7.json` — retained shared filter specification
- `ARME_SOCIAL_PROMPT_COMMAND_V7.json` — retained prompt command configuration
- `ARME_V8_FUNCTIONAL_AUDIT.md` — audit and capability boundaries
- `ARME_V8_CHANGELOG.txt` — release notes
