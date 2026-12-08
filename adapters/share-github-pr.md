# OMNI Capability Adapter: share-github-pr
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-06 09:32:01
> Classification: EXACT_REVISION (Similarity: 100% with share-github-pr)
> Categories: General Engineering

# Share GitHub PR

## Workflow

1. Confirm the target repository, branch, and PR intent before making externally visible changes.
2. Read the changed artifact or plugin folder and create a concise PR summary.
3. Run available validation commands.
4. Stage only relevant files.
5. Open or prepare the PR and report the URL or exact next command.

## Output Contract

Produce `pr-summary.md` and a PR URL or prepared branch summary.
