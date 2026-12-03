# Documentation diagram deployment

- Date: 2026-09-05
- Railway service: mello / production / docs
- Deployment: `68c11594-2195-47c6-9f2e-575a31b1864f` — SUCCESS
- [Procurement flow](https://docs-production-8a88.up.railway.app/purchase-guide#procurement-flow)
- [System architecture](https://docs-production-8a88.up.railway.app/architecture#components)
- Production checks passed at 1440 px and 390 px: both pages return 200, diagram images load, no horizontal overflow, and clicking each diagram opens its original PNG in a new tab.
- Both published PNGs are byte-identical to the checked project assets.
- Deployment IDs for web, api, seller-a, seller-b and Postgres remained unchanged.
- No purchases, payments, configuration changes or database migrations were performed.

The diagrams describe the intended Bazaar procurement flow and explicitly label the pending activation and demo-only report/invoice boundaries. Cross-agent deduplication requires the same requestKey; this is not automatic subject-level duplicate purchase detection.
