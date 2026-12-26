ARME UNIVERSAL STUDIO — FINAL MASTER EDITION
Release: 11.0.1 (consolidated master package — synchronization patch)

PURPOSE
This is the consolidated release built on the V10 Product Identity Synchronization package, with a patch correcting active-card and Universal Filter UI synchronization after filter changes and direct product selection. It retains the prior catalogue, filters, product master, SKU tools, creative builders, 3D asset workflow, campaign queue, analytics CSV import, QA, approval and security-readiness modules.

NON-NEGOTIABLE PRODUCT IDENTITY RULE
The active filtered product is the single source of truth. Category, subcategory, SKU, material, finish, size, variant and search changes must update the active product context. Poster/video generation must stop if the product identity changes during preparation or recording. Never substitute another product's image or specifications. If no product matches, clear selection and block generation.

HOW TO RUN LOCALLY
1. Extract the ZIP.
2. Open a terminal in the extracted folder (the folder containing index.html).
3. Run: python -m http.server 8000
4. Open: http://localhost:8000
5. Run automated checks: npm test (Node.js required).

MODULE INVENTORY
- Product catalogue, hierarchy, SKU and product details
- Universal advanced filters and synchronized active-product context
- Product add/edit and JSON/CSV import/export
- Poster composition with PNG/JPG export
- Motion-poster video preparation/recording with WebM workflow
- Prompt, caption and campaign content support
- GLB/GLTF asset preview and 3D/VFX render briefs
- Local campaign queue and calendar ICS export
- Analytics CSV import and summary export
- Product QA, approval/audit and security-readiness checks
- Level 10 acceptance gate and release documentation

IMPORTANT LIMITATIONS — DO NOT MISREPRESENT
This package does not itself provide connected generative AI image/video services, Blender/Unreal server rendering, live Instagram/Facebook/YouTube publishing, live platform analytics APIs, multi-user server-side locking, production authentication/RBAC, encrypted server storage, immutable audit infrastructure, or independent security certification. These require external providers, authorized accounts, secure backend infrastructure and integration testing. The browser-side checklist is not proof that these services are live.

PRODUCT DATA INTEGRITY
The included catalogue photos are retained as supplied. Do not fabricate product geometry, finishes, colours, dimensions, tests, certifications, warranties, stock or performance claims. Verify source catalogue facts before marketplace publication.

RELEASE POLICY
This is the consolidated master candidate, not a claim of 100/100 or Level 10 certification. Release acceptance requires all applicable local regression tests, real browser end-to-end evidence, external integration evidence where enabled, and independent security/performance review.
