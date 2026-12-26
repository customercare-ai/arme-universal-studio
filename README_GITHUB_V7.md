# ARME Universal Advanced Creative & Product Engineering Studio V7

## Start
1. Extract this ZIP.
2. Open `index.html` in a modern desktop browser (Chrome or Edge recommended).
3. Select a product from Product Catalogue.
4. Set the ARME Universal Advanced Filter at the dashboard.
5. Use Poster Prompt, Video Prompt, Actual Poster and Actual Motion-Poster workflows in Product Details.

## GitHub upload
Upload the complete extracted folder contents to the repository root. Keep `index.html`, JSON files, `product-images/`, and `reference-guides/` in their current relative paths. Enable GitHub Pages from the repository branch/root if you want a hosted static site.

## V7.1 Universal Filter
One shared standard controls Market, Language, Platform, Deliverable, Engineering Pipeline, Quality Tier, Output Ratio, Video Duration, Asset Verification, Audience, Approval Gate and Tone. The same context is injected into poster and video prompts. The selected ratio/language/duration are synchronized with the corresponding creative controls.

## Preserved V6 capabilities
- Product catalogue, product taxonomy and SKU filters
- 100 original product images
- Poster Prompt Generator
- Video Prompt Generator with exact 900-character normalization
- Captions, hashtags and live showcase run sheet
- Actual canvas poster composition with PNG/JPG export
- Actual motion-poster recording with browser-supported WebM export
- Contrast-first art direction and product authenticity rules

## Product protection rules
- Brand is ARME; manufacturer is Gupta Industries.
- Category and Subcategory remain separate. Group is prohibited.
- Never alter original product geometry, proportions, holes, edges, hardware, finish or colour.
- Never invent product facts, sizes, certifications, warranty, test results, performance, compatibility, price or stock.
- Use verified CAD/3D assets for true product rotation, exploded views or geometry-based animation.
- Human approval is required before publishing.

## V7.1 functional audit
See `ARME_V7_1_FUNCTIONAL_AUDIT.md` for module-by-module status and tested boundaries. The universal filter now resolves a declared route and displays whether it is local or requires an external integration. It is not a full distributed orchestrator.

## Important capability boundaries
This package is a local/static browser studio. Its actual poster workflow composes a poster around an unchanged original image. Its motion workflow records a canvas-based motion poster to WebM where supported. These are not cloud AI image/video generation services. AI image/video providers, 3D/CAD rendering, social publishing and analytics require separately connected APIs/accounts and may have licensing or usage costs. MP4 conversion requires a separate encoder/editor.

## Main files
- `index.html` — app entry point
- `ARME_UNIVERSAL_ADVANCED_FILTER_V7.json` — universal filter specification
- `ARME_SOCIAL_PROMPT_COMMAND_V7.json` — upgraded V7 command policy, retaining V6 keys/features
- `ARME_V7_PACKAGE_INVENTORY.json` — package manifest
- `ARME_V7_CHANGELOG.txt` — release notes
