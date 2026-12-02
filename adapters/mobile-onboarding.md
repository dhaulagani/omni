# OMNI Capability Adapter: mobile-onboarding
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-02 09:02:54
> Classification: EXACT_REVISION (Similarity: 100% with mobile-onboarding)
> Categories: Frontend & Human Design, AST & Code Intelligence

# Mobile Onboarding Skill

Produce a three-screen mobile onboarding flow on a single HTML page.

## Workflow

1. Read DESIGN.md.
2. Identify the app + audience.
3. Layout: three phone frames side by side. Each phone:
   - Status bar (time, battery, signal).
   - Hero artwork or icon.
   - Headline + supporting paragraph.
   - 3-dot pagination.
   - Primary CTA (full-width pill button).
   - "Skip" or alt action top-right.
4. Last phone is the sign-in / continue-with options screen.
5. Strong typography, gentle gradients, accessible contrast.

## Output contract

```
<artifact identifier="mobile-onboarding-name" type="text/html" title="Mobile Onboarding">
<!doctype html>...</artifact>
```
