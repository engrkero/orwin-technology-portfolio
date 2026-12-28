# Source map — cooperative documents v2 (Admin-encoded, not invented)

Shell for every document: `src/lib/pdf-letterhead.ts` (drawExecutiveLetterhead:
tricolour ribbon 68/22/10, crest masthead, right contact block, navy+gold double
rule, faint crest watermark, footer verify URL + Page X of Y, 3-column
signature / SCAN TO VERIFY QR / guilloche seal authentication block) +
`src/lib/orwin-letterhead.ts` constants + `src/lib/correspondence-templates.ts`
CORRESPONDENCE_LETTERHEAD. Sample checked: ORW-LTR-2026-GSVYZQ.
Note: the Admin shell itself prints "Technical Partner: Kero Graphics Studio
Code • CAC BN 8007907" — kept exactly as Admin generates it, per Keren's
correction (this overrides the earlier no-BN instruction; flag if unwanted).
QR shown as template frame; Admin generates the live QR per reference.

| Document | Admin generator / code path |
|---|---|
| letterhead | AdminCorrespondenceStudio.tsx + correspondence-templates.ts (5 templates; ORW-LTR-YYYY-XXXXXX; recipient/salutation/subject/signatory fields) |
| membership-application | legal-contracts-pdf.ts "COOPERATIVE MEMBER AGREEMENT"; member ID #ORW-XXXXXXXX (receipt-generator) |
| loan-application | loan-documents.ts (application type) + loan-agreement-pdf.ts THE FIGURES labels; ORW-LOAN-XXXXXXXX |
| guarantor-form | loan-agreement-pdf.ts Guarantor Confirmation/Mandate Letter (maximum guarantee obligation, secure-link acceptance) |
| ppe-address-verification-form | No paper generator found — based on PPE system (ppe-status-chain.ts, ORW-PPE- refs, manual officer approval) on the Admin shell |
| ajo-enrolment | No paper generator found — based on Ajo system (ajo-*.ts, ORW-AJO- refs) on the Admin shell |
| ajo-circle-agreement | legal-contracts-pdf.ts "AJO ROTATIONAL SAVINGS PARTICIPATION AGREEMENT" |
| receipt | receipt-generator.ts (OFFICIAL TRANSACTION RECEIPT, status lines, member/category/channel/narration fields, AUDITED OFFICIAL RECEIPT, SHA-256 hash, ORW-TX-) |
| invoice | No generator found — closest: receipt-generator money layout on Admin shell |
| quotation | No generator found — closest: receipt-generator money layout on Admin shell |
| proposal | No generator found — closest: Correspondence Studio letter system (ORW-LTR-) |
| company-profile | No generator found — closest: Correspondence Studio letter system; services/status wording from platform truth |
| service-agreement | legal-contracts-pdf.ts executed-contract system (generateExecutedContractPdfBytes) |
| nda | correspondence-templates.ts appointment clauses (Perpetual NDA / Trade Secret) + legal-contracts-pdf.ts |
| board-resolution | No generator found — closest: Correspondence Studio + legal-contracts-pdf.ts; registration-pending note kept truthful |
| letter-of-authorisation | Correspondence Studio letter system (ORW-LTR-) |
| project-brief | No generator found — closest: Correspondence Studio letter system |
| handover-note | No generator found — closest: Correspondence Studio letter system |
| support-request | No generator found — closest: Correspondence Studio; support@orwin.africa from letterhead constants |
| member-id-request | document-verification.ts + ORW-ID- refs; ID issued after PPE approval |

Also inspected: AdminCompletionCertificatesPanel.tsx (Ajo completion / loan
repaid / PPE certificates — not in this document list), AdminStampStudio.tsx
(official seal), document-verification.ts (verify by ref), legal/documents.ts
(master consent clauses), supabase migrations (correspondence, loan_documents).
