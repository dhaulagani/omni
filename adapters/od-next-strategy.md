# OMNI Capability Adapter: od-next-strategy
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-06 09:32:02
> Classification: EXACT_REVISION (Similarity: 100% with od-next-strategy)
> Categories: Frontend & Human Design

# OD Next Strategy V2

This bundled scenario packages the stable content used by the internal OD Next
planning and Build recipe. It is not a portable strategy selector and does not
activate itself.

When Open Design supplies a validated V2 binding, load the assets in this order:

1. `assets/core-system-prompt.md`
2. `assets/general-orchestration.md`
3. exactly one task profile selected through
   `../references/od-next-strategy/task-profile-mapping.md`

A task profile may declare `resources` — non-prompt files such as the
prototype profile's handheld device shells under
`assets/task-profiles/prototype/device-frames/`. They enter the package
identity with their profile, are never concatenated into the prompt head, and
are staged by Open Design into the project directory (`.od-frames/`) for the
rule card to reference.

The Agent chooses whether the request needs a plan or direct work. The runtime
owns task state and session continuation. A ready plan ends with the current
host-keyed production-ready marker; no machine contract is required.
