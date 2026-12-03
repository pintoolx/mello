# Mello diagram prompts

Generation mode: built-in image_gen. Destination: independent documentation website, not a slide deck. Diagrams describe the designed procurement flow, with activation and test-only limitations labeled. The final architecture uses the simplified prompt and connector correction below; earlier explorations were not published.

## Procurement flow

Use case: infographic-diagram. Make ONE polished landscape 16:9 diagram image, high resolution, presentation-ready. Traditional Chinese with English technical component labels, exact legible typography. Brand Mello: traditional Taiwanese corporate systems and printed technical documentation, warm ivory background #F7F5EF, deep navy #172B3A typography, muted green #486957 for success, subdued amber for pending and brick red for denial. Flat orthogonal boxes, thin crisp connectors with arrowheads, abundant whitespace, clear visual hierarchy. No gradients, no 3D, no invented logo, no decorative pictograms, no numbered demo steps.
Title "Mello｜採購流程". Subtitle "從企業需求到付款、發票與可核對的紀錄".
Design a clear three-horizontal-band flowchart read left-to-right in each band with a clean return connector at row ends, no crossed lines.
Top band, label "需求與決策":
"企業需求" (青葉電子／晨光貿易信用報告) → "Procurement Agent" (解析需求與限制) → "Bazaar 發現服務" → "Mello Registry" (人工範圍認證) → "Enterprise Policy".
Directly beneath policy put concise supporting facts: "GlobalData · 0.04 USDC：無發票，拒絕" in muted red, "TaiwanRisk · 0.05 USDC：符合條件，選用" in muted green. These are decision examples, not separate payment routes.
Policy has branches: red "DENY → 不付款"; amber "超過門檻 → 人工核准 → 重新檢查"; green continuation "ALLOW · 0.05 < 0.08" to next band's buyer. Show ONLY green branch proceeding directly to payment.
Middle band, label "支付執行":
"x402 Buyer" → "Seller" → "CDP Facilitator" → "Base Sepolia".
Buyer/Seller connector caption "402 條件 → 驗證 → 簽署"; Seller/Facilitator caption "verify / settle"; Base Sepolia sublabel "Test USDC 結算".
Below band a compact navy note "買方直接呼叫 Seller；Bazaar 不經手付款".
Bottom band, label "交付與入帳":
"Demo 信用報告" → "Mock Invoice Adapter" (Mello 協調測試發票) → "三方對帳" (Payment / Service / Invoice) → "MATCHED" → "Dashboard / Audit Ledger" (證據摘要上鏈確認後完成).
Connect successful testnet settlement down into this band; clearly label "結算後交付".
A bottom slim outlined note, NOT a main step: "併發與重試保護：同 requestKey 去重｜預算原子保留｜同 Payment ID + fingerprint 防重付".
Footer in readable small type: "流程設計圖｜Bazaar 已收錄，完整採購模式待啟用。Agent 固定解析；報告與發票為 Demo，非正式統一發票。"
Important: Policy is deterministic, not LLM. Do not suggest CDP controls business policy or creates invoices. Avoid implying semantic cross-agent deduplication independent of requestKey. Keep all text within frame.

## Initial system architecture exploration (not published)

Use case: infographic-diagram. Make ONE polished landscape 16:9 diagram image, high resolution, presentation-ready. Traditional Chinese with English technical component labels, exact legible typography. Brand Mello: traditional Taiwanese corporate systems and printed technical documentation, warm ivory background #F7F5EF, deep navy #172B3A typography, muted green #486957 for success, subdued amber for pending and brick red for denial. Flat orthogonal boxes, thin crisp connectors with arrowheads, abundant whitespace, clear visual hierarchy. No gradients, no 3D, no invented logo, no decorative pictograms, no numbered demo steps.
Title "Mello｜系統架構". Subtitle "服務發現、企業控制、支付與證據分層".
Create an extremely clear architecture diagram with labeled ownership boundaries and purposeful connectors, not a process timeline.
Left narrow section: "企業使用者" above "主系統介面" with subtitle "任務／採購紀錄／Audit Ledger", arrow to middle Mello API.
Center large outlined boundary headed "Mello｜企業採購控制層", occupying roughly 55% of width. Inside:
upper row boxes "Procurement Agent" (固定需求解析), "Discovery / Registry" (服務發現＋人工範圍認證);
middle row "Enterprise Policy" (白名單／預算／發票／payTo), "Payment Controls" (核准／凍結／付款放行), "x402 Buyer" (直接呼叫 Seller);
bottom row "Mock Invoice Adapter" (TEST INVOICE), "Reconciliation" (Payment / Service / Invoice), "Audit Anchoring" (證據摘要).
A wide cylinder-shaped database at bottom inside boundary "PostgreSQL" with small text "Intent · Payment · Invoice · AuditEvent". Use a shared internal backbone connector to persistence instead of too many crossing arrows.
Controls note within boundary above database: "併發保護：requestKey 去重 · 預算原子保留 · Payment ID / nonce · 放行鎖".
Outside Mello boundary upper right separate box "CDP Bazaar" subtitle "服務目錄／公開搜尋", connect bidirectionally ONLY to Discovery / Registry, caption "發現服務".
Right middle separate boundary "Seller Resource Servers": two small boxes "GlobalData API" (0.04 USDC／無發票) and "TaiwanRisk API" (0.05 USDC／Demo 發票支援). Bidirectional arrow between x402 Buyer and seller boundary caption "HTTP 402／付款授權／報告".
Right below sellers box "CDP Facilitator" subtitle "Coinbase Developer Platform", arrow FROM Sellers to facilitator labeled "verify / settle".
Bottom-right outlined chain boundary "Base Sepolia｜測試鏈" containing TWO separate boxes "Test USDC" (買方 → Seller) and "MelloAuditRegistry" (授權／結果摘要).
Arrow facilitator → Test USDC labeled "結算".
Separate arrow Mello Audit Anchoring → MelloAuditRegistry labeled "AUTHORIZE / FINALIZE"; never connect Bazaar directly to chain; never depict Mello as custodian or custom facilitator.
A thin return connector from Mello Reconciliation to main system may be omitted to avoid clutter; client↔API sufficient.
Bottom readable footnotes:
"Registry 認證 ≠ 企業白名單；Bazaar 不經手款項，Mello 不託管主網資金。"
"目前：Bazaar 已收錄，完整採購模式待啟用；Agent 固定解析，報告／發票為 Demo。"
"同 requestKey 才去重；已放行付款不可由凍結追回。"
Keep all text legible, use limited short labels, clean orthogonal arrows with unambiguous arrowheads. No invented logo. No document-site integration.
