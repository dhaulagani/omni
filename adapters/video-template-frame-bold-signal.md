# OMNI Capability Adapter: video-template-frame-bold-signal
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-06 09:32:03
> Classification: EXACT_REVISION (Similarity: 100% with video-template-frame-bold-signal)
> Categories: Frontend & Human Design

# Bold Signal Frame

Bold colored card on a dark gradient — big section number, nav breadcrumb, orange card sliding in, title rising.

## What this template is

A HyperFrames-ready HTML + CSS + GSAP motion composition, bundled under `source/`. It renders deterministically to MP4 / WEBM at 16:9, 9:16, 1:1, default 15s, 60fps.

**Best for:** Section / chapter divider · Bold launch statement · High-impact title card

## Workflow

1. Read `source/index.html` to understand the named layers and the animation timeline.
2. Replace the sample copy (headlines, figures, labels) with the user's real content; keep the motion timing and visual signature intact.
3. Keep the composition self-contained under `source/`; do not introduce external network assets that would break a headless render.
4. Render to MP4 via the html-video / HyperFrames renderer.

## Attribution

Source: html-video `templates/frame-bold-signal` (license Apache-2.0). Derived from frontend-slides (Zara Zhang, MIT) — https://github.com/zarazhangrui/frontend-slides.
