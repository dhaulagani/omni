# OMNI Capability Adapter: community-import-smoke-test
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-02 09:02:53
> Classification: EXACT_REVISION (Similarity: 100% with community-import-smoke-test)
> Categories: Testing & Quality Assurance, Frontend & Human Design, Reverse Engineering & Inspection

# Community Import Smoke Test

Use this plugin when validating that OpenDesign can import community plugins
from a local folder, a zip archive, a GitHub subpath, or a marketplace entry.

When this plugin is applied:

1. Identify the import path the user is testing: folder, zip, GitHub, or marketplace.
2. Produce a compact import receipt that includes the plugin name, source kind,
   files detected, and any user note.
3. Keep the output intentionally small so install, apply, and provenance states
   are easy to inspect in the UI.

Do not require network access, shell commands, external connectors, or secrets.
This plugin exists to exercise install and apply plumbing, not to perform a
production workflow.
