# OMNI Capability Adapter: 100x-status
> Ingested from: https://github.com/DeadInternetStudios/100x-engineer-skill
> Timestamp: 2026-12-02 22:34:20
> Classification: EXACT_REVISION (Similarity: 100% with 100x-status)
> Categories: Code Minimization & Pragmatism, Frontend & Human Design, Memory & Knowledge Continuity, AST & Code Intelligence

# Status

The owner asks where we are at with this project. Answer short, always in this shape. Nothing builds, nothing is asked back unless one line at the end names the one decision waiting on the owner.

Messages to the owner follow `100x ref voice`: the answer first, one idea per line, one question last, every fact kept.

## Steps

1. Run `100x status`. Read `.100x/STATE.md` and the last five lines of `.100x/decisions.tsv`. `git log --oneline -5`. Its Stage, Next and Risks lines are cut short, and a State line means STATE.md is behind the log, so trust the log and the commits over the file.
2. Answer in at most six lines, one idea per line:
   - **Stage.** Which stage the run is at, in plain words. `100x ref words` has a phrase for each stage. In the judge rounds, add the round and what the last judge said from the `Rounds` line, and say so when a grind is on and how it stands.
   - **Done.** What is finished and proven, with the number or screenshot that proves it.
   - **Next.** The one next step.
   - **Risks.** Open risks from `STATE.md`, or "none".
   - **Waiting.** The one thing waiting on the owner, or "nothing".
3. No brief and no run in this folder: say so in one line and ask what they want built.
