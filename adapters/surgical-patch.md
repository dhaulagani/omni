# OMNI Capability Adapter: surgical-patch
> Ingested from: https://github.com/juliusbrussee/caveman
> Timestamp: 2026-12-09 09:02:10
> Classification: EXACT_REVISION (Similarity: 100% with surgical-patch)
> Categories: Debugging & Root Cause

# Surgical patch

Reproduce failure first when economical; otherwise capture strongest available evidence.

- Trace symptom to responsible mechanism.
- Change narrowest layer that owns incorrect behavior.
- Preserve unrelated behavior and user changes.
- Avoid cleanup, renaming, and abstraction outside fix.
- Add only regression proof relevant to task.

Run focused proof plus nearest affected gate. Stop when failure is fixed and regression proof passes.
