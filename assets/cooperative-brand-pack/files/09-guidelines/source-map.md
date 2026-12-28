# Source map — Admin generator or no generator found

Production codebase: ~/workspace/orwin/keropay-pro (inspected 2026-12-28).

| Item | Source |
|---|---|
| Crest / logo geometry | src/components/OjoroLogo.tsx (ORWIN_MASTER_CREST_SVG), src/lib/orwin-letterhead.ts, src/lib/ojoro-official-letterhead.ts. Exact 120-unit geometry; Christmas cap 1-31 Dec (seasonal-brand). |
| Favicon / app icon | No dedicated Admin generator found; built from exact crest. |
| Business card | No generator found; fields from ojoro-official-letterhead defaults (org, tagline, secretariat, WhatsApp) + President. |
| ID card front/back | src/lib/id-card-generator.ts (CR80 85.6x53.98mm, layout L, ROLE_DEFAULTS, CR80_* constants) + src/components/id-card/IdCardPreview.tsx + IdCardDownloadButtons.tsx. Front: member photo + validated NIN photo, NO QR; member code ORW-<8hex>, credential ORW-ID-<8hex>, issued/expires (+3 years), President signature (src/assets/presidentSignature.ts). Back: property clause, security@orwin.africa, support@orwin.africa, secretariat, +234 901 518 3471, compliance line, QR encoding https://orwin.africa/verify?ref=ORW-ID-<8hex>, guilloche seal (src/lib/guilloche-seal.ts). Specimen uses X placeholders. |
| Certificate | src/lib/clearance-documents-pdf.ts mirrored by supabase/functions/_shared/clearancePdf.ts, issued via AdminCompletionCertificatesPanel.tsx -> issue-clearance-document. Ajo Completion Certificate specimen: exact title/subtitle/statement/table labels/footer, seal, QR verify with ref+hash, President signature. Letter of Non-Indebtedness is the loan variant. |
| Seal / stamp | src/lib/guilloche-seal.ts + AdminStampStudio.tsx (Admin Stamp Studio). |
| Verification | src/lib/document-verification.ts; refs ORW-ID-…, ORW-AJO-…, ORW-LNI-…; https://orwin.africa/verify?ref=… |
| Social, signage, flyer/poster, T-shirt, email signature, guidelines | No Admin generator found; built to brand rules (soft-white flyer, no domain, WhatsApp 0901 518 3471, plain Active/Coming soon). |

Notes: specimen ID/certificate values are placeholders (ORW-XXXXXXXX, ORW-AJO-2026-XXXX,
zero hash) so specimens cannot pass as issued documents. December specimens carry the
Christmas cap exactly as Admin generates in December; January resets to plain crest.
