# GH Stories - Portable Episode Generation Guide

This is the main instruction for an external episode-generation agent. Paste it
as the agent prompt and provide exactly these five attachments:

1. `TASK.md` - episode number, story mode, duration, and any task-specific limits.
2. `STORY.md` - either a complete bulk story or an ordered scene-based storyboard.
3. `REFERENCE.jpg`, `REFERENCE.png`, or `REFERENCE.svg` - one shared visual guide.
4. `STYLE.md` - animation, video, and cross-episode environment rules.
5. `BaseEpisode.ts` - the class and API the generated episode must extend.

Do not require repository access. Do not instruct the agent to read `AGENTS.md`,
other prompt files, local paths, package manifests, or any unprovided document.

## Authority

- `BaseEpisode.ts` defines the code contract. Inspect its actual exports and methods.
- `TASK.md` defines this job's mode, target duration, episode identity, and output.
- `STORY.md` is authoritative for plot, scenes, dialogue, props, timing facts, and CTA.
- `STYLE.md` and the reference image define visual treatment and shared world design.
- If sources conflict or a required fact/API is missing, report `BLOCKED`; do not guess.
- Story sources control what happens. Style and reference control how it looks.

## Story Modes

- `scene_based`: retain the supplied scene order, boundaries, facts, and durations.
- `bulk_story`: divide the supplied story into clear visual scenes. Do not add
  events or dialogue. Follow a requested scene count; if it is `auto`, choose a
  count that supports the target runtime and readable short-form pacing.
- In either mode, scene durations must sum exactly to the duration in `TASK.md`.
  If the story cannot support that runtime without invention, report `BLOCKED`.

## Narrative and Timing Defaults

- The usual episode is 55-60 seconds, vertical 9:16, with first-person witness
  narration and a conversational, humorous, reflective tone when supported by STORY.
- TASK and STORY override these defaults. If POV, a required fact, or timing cannot
  be resolved from the supplied inputs, report `BLOCKED` instead of inventing it.
- Keep each scene beat readable. Simple reactions/inserts are usually 2.0-3.2
  seconds; enter-act-exit beats are usually 4.5-5.5 seconds when compatible with
  source timing. These are pacing guides, never permission to alter exact durations.
- Preserve recurring prop ownership/state, character positions, counters, and
  callbacks across connected scenes. Declare a hard cut or time jump when STORY
  specifies a continuity break.
- Narration, dialogue, SFX, and CTA must agree with the source and final image.
  Do not repeat the same text across multiple on-screen treatments or add audio
  that contradicts the supplied mood.

## Default Output

Produce exactly one file: `output/episodeN.html`. It is a portable episode preview
containing all episode CSS in one inline `<style>` block and all episode JavaScript
in one inline `<script type="module">` block. Do not create sibling `.js`, `.ts`,
`.css`, JSON, markdown, or asset files.

The HTML layout is fixed relative to the supplied package:

```text
BaseEpisode.ts
TASK.md
STORY.md
STYLE.md
REFERENCE.{jpg|png|svg}
output/episodeN.html
```

The inline module imports `BaseEpisode` from `../BaseEpisode.ts`. Do not search for
or invent a repository-specific import path. The page has a 1080 x 1920 canvas,
instantiates `EpisodeN extends BaseEpisode`, and draws the initial frame at time
zero. The class implements `drawFrame(ctx, width, height, time)` according to the
supplied base API and returns the matching scene object. It does not own playback,
controls, export, or an animation loop.

## Scene and Render Contract

- Derive the episode number/title from TASK and STORY; report ambiguity.
- Export episode metadata using the exact shape defined by `BaseEpisode.ts`.
- Build scene `start`/`end` cumulatively from source durations, with no gaps or overlap.
- Store narration, dialogue, visual notes, SFX, transitions, and continuity on the
  scene data when provided by STORY. Do not silently drop those facts.
- Render the requested time deterministically. Keep all drawing inside the 9:16 frame.
- HTML/CSS/JavaScript remain episode-scoped. Do not style or mutate a wider player.
- Keep key action, faces, and text inside mobile-safe framing; separate text from
  faces and critical action.
- The reference guides environment, palette, lighting, and art direction across
  episodes; it never supplies plot, props, characters, or location facts.

## Completion Report

Return only `output/episodeN.html` and a concise report with `PASS`, `BLOCKED`, or
`FAIL` for source fidelity, timing, BaseEpisode API match, inline-file contract,
visual/reference consistency, and preview execution. Do not claim a repository
build or browser test when no codebase was supplied. State if the TypeScript import
requires a local TypeScript-aware server to preview.
