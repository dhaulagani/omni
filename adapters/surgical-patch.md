# OMNI Capability Adapter: surgical-patch
> Ingested from: https://github.com/juliusbrussee/caveman
> Timestamp: 2026-12-02 22:34:36
> Classification: BRAND_NEW_CAPABILITY (Similarity: 12% with investigate-first)
> Categories: Debugging & Root Cause

# Surgical patch

Reproduce failure first when economical; otherwise capture strongest available evidence.

- Trace symptom to responsible mechanism.
- Change narrowest layer that owns incorrect behavior.
- Preserve unrelated behavior and user changes.
- Avoid cleanup, renaming, and abstraction outside fix.
- Add only regression proof relevant to task.

Run focused proof plus nearest affected gate. Stop when failure is fixed and regression proof passes.
