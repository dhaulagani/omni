# OMNI Capability Adapter: migration
> Ingested from: https://github.com/juliusbrussee/caveman
> Timestamp: 2026-12-06 09:29:25
> Classification: EXACT_REVISION (Similarity: 100% with migration)
> Categories: Frontend & Human Design

# Migration

Map current readers, writers, data shape, compatibility window, and ownership before editing.

- Define forward path and rollback path.
- Preserve existing data; make destructive steps explicit and separately authorized.
- Keep mixed-version operation safe where rollout can overlap.
- Sequence expand, migrate, verify, then contract when applicable.
- Make retries idempotent and partial failure observable.
- Verify old and new paths at required transition stages.

Stop after requested stage passes; do not perform later destructive contraction implicitly.
