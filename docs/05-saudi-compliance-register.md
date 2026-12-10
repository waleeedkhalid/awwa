# Saudi regulatory register (research draft)

Status: **research, not approved.** Compiled 2026-12-10 from public web sources. It is not legal advice and
sets no product threshold. `04-mvp-scope-v1.0.md` still wins on any conflict. Feeds D09 (privacy and
regulatory review) and D16 (qualified safety reviewers). Every row needs confirmation by qualified Saudi counsel.

## 1. Regulations found

| # | Entity | Instrument | What it requires (as read) | Where it hits AWWA |
|---|---|---|---|---|
| 1 | SDAIA | Personal Data Protection Law (PDPL) and Implementing Regulation | Health Data is Sensitive Data. Health data processing is restricted to the minimum needed and access is limited. Consent must be specific, free and informed. A written impact assessment is required when processing Sensitive Data. | Pain reports, injuries, safety screening answers, birth year, weight and height. The onboarding consent is one checkbox that records all three consent types against a placeholder "1.0" document. |
| 2 | SDAIA | Regulation on Personal Data Transfer Outside the Kingdom | Appropriate safeguards and a documented risk assessment for transfers abroad. Transfers limited to the minimum data needed. The rules also apply to onward transfers. | Supabase project is in ap-southeast-2 (Sydney). PostHog is on the EU host. PostHog's data warehouse sync reportedly copies about 60 Supabase tables. |
| 3 | SFDA | Guidance on Digital Health Products (MDS-G027) and AI/ML medical software (MDS-G010) | A product is a medical device when its intended use is diagnosis, treatment, monitoring or management of a medical condition. A general-wellness product must make no such claim and must state in Arabic and English that it is not intended for medical purposes. | Safety screening outcomes ("medical evaluation required"), pain handling and plan suspension must stay on the wellness side. Marketing and in-app wording must avoid medical claims. The engine is deterministic rules, with no AI. |
| 4 | NDMO | National Data Governance Policies (data classification, personal data protection) | Not read in detail. | Applicability to a private consumer app not confirmed. |
| 5 | NCA | Essential Cybersecurity Controls (ECC 2-2024) | Not read in detail. National cybersecurity baseline. | Applicability to a private consumer app not confirmed. |

## 2. Not covered (open research)

- PDPL breach notification deadlines, data protection officer appointment rules, controller registration, retention limits and penalties.
- Data subject rights handling (access, correction, deletion, withdrawal of consent) against the existing delete-account function.
- Whether SDAIA has issued separate guidance on AI use. AWWA has no runtime AI.
- Ministry of Health digital health controls for a fitness app.
- Ministry of Commerce consumer and e-commerce rules, and telecom regulator rules. Relevant only once payments exist (out of MVP scope, see M14).
- Apple App Store and Google Play health-data and privacy-label requirements.

## 3. Actions this implies (all need an owner decision)

1. Replace the single consent checkbox with separate, specific consents and real policy text (M15 and D09).
2. Decide where personal data may be stored and processed, document each transfer, and run the impact assessment.
3. Stop sending health fields (`pain_reported`) and email to PostHog. Turn off the Supabase warehouse sync for health and `auth.*` tables.
4. Review all wording against the SFDA wellness boundary before the safety rules (D03, D04) are written, and add the Arabic and English "not for medical purposes" statement.
5. Name qualified Saudi counsel and a qualified safety reviewer (D09, D16).

## 4. Sources

- PDPL: https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf
- PDPL Implementing Regulation: https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf
- Regulation on Personal Data Transfer Outside the Kingdom: https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf
- Summary of sensitive data, health data and impact assessment duties: https://www.clearycyberwatch.com/2024/01/saudi-arabias-data-protection-law-and-regulations-come-into-effect/
- SFDA MDS-G027 (digital health products): https://www.sfda.gov.sa/en/guide/19247
- SFDA MDS-G010 (AI/ML medical devices): https://www.sfda.gov.sa/sites/default/files/2023-01/MDS-G010ML.pdf
- Secondary summary of MDS-G027 wellness rules (not official): https://allcare.sa/resources/sfda-digital-health-software-as-a-medical-device-and-artificial-intelligence-medical-device-requirements-in-saudi-arabia-mds-g027-and-mds-g010-for-international-manufacturers/
- NCA Essential Cybersecurity Controls: https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/
- NDMO overview: https://saudipedia.com/en/national-data-management-office-ndmo

## 5. Architecture rules from this register (design target, from 2026-12-10)

Every new feature and every change to the system must follow these. Items marked "now" are not yet true in the code.

| Area | Rule | State |
|---|---|---|
| Consent | One consent per purpose (terms, privacy, health data), each with the real document version. | Done 2026-12-10: three separate consents, enforced in the database. Document text and version are still placeholders (M15). |
| Analytics | Events carry no health fields and no email. PostHog starts only after consent. | Done 2026-12-10: opt-in after consent, user id only, no pain flag. Events before consent (sign-in funnel) are not counted. |
| Warehouse | No health or `auth.*` tables sync to PostHog. | Now: about 60 tables sync. |
| Hosting | Every service holding personal data is listed in a transfer register with its region and safeguard. Region choice is D08. | Supabase in Sydney, PostHog in EU, neither documented. |
| Wording | No diagnosis, treatment or prevention claims. Arabic and English "not for medical purposes" statement. | Added to sign-in and onboarding, English and Arabic. Arabic text needs a native review. |
| Safety rules | D03 and D04 are worded against the SFDA wellness boundary before they are written. | Specs not started. |
| Data rights | Deletion exists. Access, correction and consent withdrawal need design. | Deletion only. |
| Process | Impact assessment, breach plan and data protection officer check are completed before launch. | Not started. |
