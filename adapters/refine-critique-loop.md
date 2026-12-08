# OMNI Capability Adapter: refine-critique-loop
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-06 09:32:01
> Classification: EXACT_REVISION (Similarity: 100% with refine-critique-loop)
> Categories: Code Minimization & Pragmatism

# Refine Critique Loop

## Workflow

1. Read the existing artifact and identify the user's refinement goal.
2. Run a structured critique for hierarchy, fit, accessibility, responsiveness, and artifact-specific quality.
3. Apply the smallest useful patch.
4. Re-run critique and stop when quality converges or the iteration limit is reached.
5. Return a diff summary and what changed.

## Output Contract

Patch the existing artifact and produce `refine-summary.md`.
