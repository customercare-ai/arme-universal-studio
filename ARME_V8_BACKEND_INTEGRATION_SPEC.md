# ARME V8 Production Backend Integration Specification

This is the required next deployment layer. Do not put credentials in GitHub Pages or frontend JSON.

## Reference architecture
- Frontend: GitHub Pages static studio.
- API: HTTPS FastAPI service behind a reverse proxy.
- Identity: managed OIDC provider; roles: Admin, Product Editor, Creative Operator, Approver, Analyst, Viewer.
- Database: PostgreSQL for product references, campaign jobs, approvals and audit metadata.
- Object storage: private S3-compatible bucket with signed URLs.
- Secrets: cloud secret manager for OAuth client secrets and refresh tokens.
- Workers: isolated queue workers for Blender/Unreal jobs, media processing and platform API jobs.
- Audit: append-only server audit records with actor, timestamp, action, object ID, before/after hashes and request ID.

## Minimum API contracts
- `GET /api/v1/products/{product_code}` — fetch verified product master.
- `POST /api/v1/assets` — authenticated upload; MIME sniffing, size limits, malware scan, checksum and provenance.
- `POST /api/v1/render-jobs` — create a Blender/Unreal render handoff job; require verified CAD asset and approval.
- `GET /api/v1/render-jobs/{job_id}` — job state and logs.
- `POST /api/v1/campaigns` — create a draft campaign.
- `POST /api/v1/campaigns/{id}/approve` — approver-only transition.
- `POST /api/v1/publish/{platform}` — queue a platform post only after OAuth, approval and platform policy checks.
- `POST /api/v1/analytics/import` — ingest user-exported CSV.
- `GET /api/v1/analytics/reports/{id}` — retrieve computed report.
- `GET /api/v1/audit` — role-limited audit search.

## Mandatory security controls
- OIDC login, MFA for privileged roles, RBAC and least privilege.
- OAuth authorization-code flow; tokens encrypted at rest and never returned to browser.
- CSRF protection for cookie sessions, CORS allowlist, rate limits and request validation.
- Content Security Policy, HSTS, X-Content-Type-Options and secure cookie flags.
- File extension + MIME + magic-byte validation, malware scanning and storage outside web root.
- Secrets in managed vault; secret scanning in CI; dependency scanning and pinned versions.
- Database encryption, backups, retention policy and restore tests.
- Append-only audit storage, alerting, incident response and penetration testing.
- Human approval and product QA enforced server-side, not only in JavaScript.

## External platform requirements
Each social platform requires its own developer app, approved scopes, OAuth setup, account eligibility and review where applicable. API permissions and publishing capabilities vary by platform and may change. Do not promise automatic publishing until a real authorized test post succeeds.

## CAD / rendering requirements
A true product turntable, exploded view or technical animation requires an approved CAD/3D model (e.g. GLB/GLTF/STEP) matched to the product code and checked by engineering. Browser preview is not a substitute for CAD verification. Blender/Unreal render workers must run in a separate controlled environment.
