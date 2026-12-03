# Architecture final prompt

Built-in image_gen; simplified architecture for the documentation website.

Create ONE technical architecture diagram for Mello documentation website. Landscape 16:9. OPAQUE WHITE background, plain navy thin rectangular outlines and black/navy text. No icons, gradients, decoration or transparency. Exact Traditional Chinese and English labels below, no invented text or extra footer. Match a restrained corporate engineering document. NOT a slide cover: title modest at top-left "Mello｜系統架構". Prioritize accurate arrows above all else. Few large clear boxes and ample whitespace.
Three columns, all boxes aligned in rows. LEFT: at upper left "主系統介面"; center huge outlined container "Mello Core API", RIGHT external services.
Inside center container four stacked simple wide boxes:
"Procurement Agent / Discovery"
"Mello Registry / Enterprise Policy"
"x402 Buyer"
"Invoice / Reconciliation / Audit"
These four modules are one API. Add text at base of container "requestKey 去重 · 預算原子保留 · Payment ID 防重付".
Below center container a separate box "PostgreSQL" subline "採購紀錄／付款／發票／AuditEvent", arrow Core API to PostgreSQL.
Right column five separate boxes vertically aligned:
"CDP Bazaar" (small subtitle "服务目錄" but use Traditional "服務目錄")
"Seller A / Seller B"
"CDP Facilitator"
"Base Sepolia / Test USDC"
"MelloAuditRegistry" (subtitle "Base Sepolia 證據摘要")
Exactly these external connections:
1. 主系統介面 ↔ Mello Core API labeled "HTTPS".
2. Procurement Agent / Discovery ↔ CDP Bazaar labeled "搜尋服務".
3. x402 Buyer ↔ Seller A / Seller B labeled "HTTP 402／付款授權／報告".
4. Seller A / Seller B → CDP Facilitator, vertical arrow labeled "verify / settle".
5. CDP Facilitator → Base Sepolia / Test USDC, vertical arrow labeled "結算".
6. Invoice / Reconciliation / Audit → MelloAuditRegistry, route orthogonally through clear white space BELOW the core container and database if necessary; label "AUTHORIZE / FINALIZE". This arrow MUST NOT touch or point to CDP Facilitator. No arrow between Test USDC and MelloAuditRegistry; both are separate chain functions.
Top-left 主系統介面 can be midway-left for horizontal connection to main boundary.
ONLY three footnotes, exact text:
"Bazaar 發現服務；Mello 控制採購；Facilitator 驗證與結算付款。"
"Testnet only｜報告與發票為 Demo；Bazaar 完整採購模式待啟用。"
"不同 requestKey 不自動去重；凍結不能追回已放行付款。"
No other text. Render Chinese perfectly, no crop, no overlapping arrows.

## Final targeted correction

Change ONLY ONE CONNECTOR in this architecture diagram. The horizontal bidirectional arrow labeled 'HTTP 402／付款授權／報告' currently mistakenly points from x402 Buyer at CDP Facilitator. Reroute that arrow: start at the x402 Buyer box's right edge, go right to the open space between columns, go UP, then right to the LEFT EDGE OF THE 'Seller A / Seller B' BOX. Put arrowheads at buyer and SELLER endpoints. It MUST connect buyer with SELLER, NOT facilitator. Keep CDP Facilitator connected only to Seller (vertical verify/settle arrow) and Test USDC (vertical settlement arrow). Everything else including layout, all text, colors, footnotes, borders, title, and the separate audit arrow must remain exactly unchanged. Opaque white background.
