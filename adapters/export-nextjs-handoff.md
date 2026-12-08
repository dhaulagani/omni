# OMNI Capability Adapter: export-nextjs-handoff
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-06 09:32:01
> Classification: EXACT_REVISION (Similarity: 100% with export-nextjs-handoff)
> Categories: Code Minimization & Pragmatism, Frontend & Human Design

# Export Next.js Handoff

## Workflow

1. Read the accepted artifact and identify components, assets, layout tokens, and interactions.
2. Generate a Next.js App Router folder with page, component, and style boundaries.
3. Preserve visual fidelity while using maintainable component names and accessible markup.
4. Run available typecheck or build commands when a package is present.
5. Return a diff summary and handoff notes.

## Output Contract

Produce `nextjs-handoff/` and `handoff-summary.md`.
