# OMNI Capability Adapter: video-template-vfx-text-cursor
> Ingested from: https://github.com/nexu-io/open-design
> Timestamp: 2026-12-02 09:02:56
> Classification: EXACT_REVISION (Similarity: 100% with video-template-vfx-text-cursor)
> Categories: Frontend & Human Design

# VFX Text Cursor

Cursor light trail, chromatic rays, and directional flares for word-by-word quote reveals in video intros.

## What this template is

A HyperFrames-ready HTML + CSS + GSAP motion composition, bundled under `source/`. It renders deterministically to MP4 / WEBM at 16:9, 9:16, 1:1, default 15s, 60fps.

**Best for:** Code demo intro · Tech narrative · Terminal vibe

## Workflow

1. Read `source/index.html` to understand the named layers and the animation timeline.
2. Replace the sample copy (headlines, figures, labels) with the user's real content; keep the motion timing and visual signature intact.
3. Keep the composition self-contained under `source/`; do not introduce external network assets that would break a headless render.
4. Render to MP4 via the html-video / HyperFrames renderer.

## Attribution

Source: html-video `templates/vfx-text-cursor` (license Apache-2.0).
