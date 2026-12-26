# ARME Final Master — Acceptance Matrix

This matrix distinguishes what is present in the package from what still needs external systems or evidence. A visible UI control alone is not proof of a live integration.

| Workstream | Included in package | Acceptance evidence still required |
|---|---|---|
| Product Master / catalogue | Local catalogue and product editing | Validate every record against authoritative catalogue |
| Category / subcategory / SKU filters | Local filtering and synchronized selection | Browser test every filter combination and empty-result case |
| Product identity lock | Generation/export guards in local workflows | Test rapid filter changes, image-load race and recording interruption |
| Poster studio | Local canvas composition and PNG/JPG export | Visual QA across products, ratios, browsers and export resolutions |
| Video studio | Local motion-poster / WebM workflow | Test duration, audio expectations, codec compatibility and product-change abort |
| Prompt / captions | Local prompt and copy workflows | Human review; never allow unverified claims |
| 3D / CGI / VFX | GLB/GLTF preview and render brief | Integrate and test an actual render worker such as Blender/Unreal |
| Campaign planning | Local queue and ICS/JSON export | Validate calendar imports and approval process |
| Social publishing | Workflow preparation only | Official APIs, OAuth, permissions, secure backend and live post tests |
| Analytics | CSV import and summary | Validate against platform exports; live API integration remains separate |
| QA / approval / audit | Local checks and browser-side records | Server-side immutable logs and multi-user approval evidence |
| Security | Readiness checklist | Threat model, penetration test, auth/RBAC, encryption, backup/restore review |
| Deployment | Static browser package and npm test | CI, staging, production monitoring, rollback and recovery drill |

## Mandatory cross-module regression scenarios
1. Select product A, generate a poster, change category to product B, and confirm every visible product field/image switches to B.
2. Start poster image preparation for A, switch to B before image load completes, and confirm export is blocked or the output is regenerated for B.
3. Start video recording for A, switch to B, and confirm the recording is discarded rather than exported as a mixed-product video.
4. Apply filters that return zero products and confirm no old product remains active and generation is disabled.
5. Clear filters and confirm the active product, SKU and hierarchy are consistent in catalogue, details, poster, video and campaign context.
6. Import/export product data and confirm original image filenames and verified product fields remain intact.
7. Test on current Chrome, Edge and Firefox desktop, plus mobile viewport layouts.

## Release decision
Do not mark Level 10 or 100/100 until all applicable rows have dated evidence, external services are actually connected where claimed, and security/performance testing is independently reviewed.
