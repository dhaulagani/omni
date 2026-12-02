# OMNI Capability Adapter: create-live-artifact-ops
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-02 09:02:53
> Classification: EXACT_REVISION (Similarity: 100% with create-live-artifact-ops)
> Categories: Testing & Quality Assurance, Frontend & Human Design

# Example Live Ops Artifact

Use this plugin when the user asks for a live artifact that summarizes changing operational data.

## Workflow

1. Identify the source system or choose a mock source when no connector is available.
2. Define the artifact schema: KPIs, freshness, feed items, and owner actions.
3. Create a self-contained HTML artifact that renders a useful seeded state.
4. Include stale and refresh affordances in the UI copy.
5. Return `index.html` and note which connector can be wired later.

## Quality Checks

- The artifact still works with seeded mock data.
- Freshness and source status are visible.
- The user can tell what action to take next.
- The layout remains useful when values change.
