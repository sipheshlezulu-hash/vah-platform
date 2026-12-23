# VAH Afrika V5 release checklist — 13 December 2026

## Deployment
- Public worker: vah-afrika-unified. Bindings AI, DB (vahhub), CHAT_RATE (4104; 6/minute). Apply migrations 001–003. Release commit 42909f82c2727b1efb4dbeeb00772c341b00f1c6.
- Creator portal: vah-creator-portal. Bindings DB (vah-creator-portal-db), LOGIN_RATE (4105; 5/minute). Apply portal/schema.sql and portal/002_quarterly_reviews.sql. Release commit 0801d35af6d99d47bccd3c953f7c52554637696e.
- The two databases remain separate. No private opportunity records are exposed publicly. No AI model receives private creator data.
- AI daily cap remains 30 attempts plus fixed-topic guide budget.

## Publishing controls
Public provider resources and public calls are separate tables in vahhub. An authorised database administrator may insert a reviewed source or call using parameterised statements, with published=0 by default. Verify provider identity, official HTTPS link, eligibility, date and deadline, then publish explicitly. Calls appear only when published, reviewed within the last seven days, and deadline date has not passed (UTC date). Sources are evergreen discovery links, not confirmed active calls. Verify dates and local closing times with official providers. No scraping or automatic publication is enabled.

## Verification performed
Mobile-sized browser rendering of V5 retrieved five official resources, initialized the resource filter count, rendered mobile navigation and returned an AI-generated opportunity answer with the directory link. Portal V1.1 health checked the quarterly review table and confirmed rate-limit binding. Source anchor checks passed. Full visual/mobile testing, actual filter selection, login/key rotation and all authenticated project-write/review routes remain to be verified.

## Launch gates
1. Rotate pilot credentials and verify sign-in, logout, expiry, cross-account isolation, project and review writes. Establish formal account recovery and retention procedures.
2. Add staff role-based mentor assignment, approved Homecoming cohort administration and reporting. Self-reflections are not formal mentor assessments.
3. Establish opportunity review ownership and publication cadence; publish only confirmed open calls.
4. Confirm commercial terms, fulfilment, payment provider merchant onboarding, webhook verification, refunds and reconciliations. No checkout is active.
5. Complete privacy/security/accessibility and image-rights review; verify external form, links, and imagery.
6. Confirm official domain cutover and rollback plan; preserve all mail DNS and keep existing HostAfrica service until verified. Do not remove preview noindex until production release. Configure automated deployment if required.
