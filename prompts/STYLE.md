# GH Stories - Animation and Video Style

This file is the visual and production direction for generated episodes. The
single supplied reference image is the shared world/environment anchor. The
storyboard remains the only source of episode events and facts.

## Format and Audience

- Primary format: vertical short-form animation, 9:16, designed for phone screens.
- Compose for fast visual comprehension at small size; protect faces, action,
  captions, and key props from the platform-safe margins.
- As a framing guide, characters should occupy roughly 15-22% of frame height in
  establishing shots and 22-32% in action/medium shots when the scene allows.
- Use a polished, conventional 2D animated-character style. Do not default to
  stick figures, hand-drawn sketches, or paper textures.
- Avoid photorealism, 3D rendering, and cinematic-render effects.

## Reference-Locked World

Use the supplied `REFERENCE.jpg`, `REFERENCE.png`, or `REFERENCE.svg` consistently
across episodes. Preserve its environment identity through:

- Palette and color relationships.
- Lighting direction, contrast, atmosphere, and time-of-day treatment.
- Architecture, materials, surface language, and background density.
- Repeating environmental motifs and spatial composition.
- A consistent level of detail, shape language, and visual finish.

Adapt the shared world to each scene's source-defined location and action. Do not
force a location from the reference into a scene that specifies another place.
The reference is not permission to invent plot, characters, props, brands, or
locations. If it conflicts with explicit storyboard facts, keep the facts and
adapt only the visual treatment that remains compatible.

## Character Continuity

- Use the storyboard for character identity, age, clothing, accessories, and role.
- Keep each character recognizable across scenes with stable proportions, colors,
  costume details, and silhouette unless the story explicitly changes them.
- Stage expressions and poses to communicate the source-defined emotion clearly.
- Do not add characters or redesign story-defined characters without source support.

## Short-Form Craft

- Establish a clear focal point and readable foreground/midground/background.
- Make motion purposeful: action, camera movement, and transition should support
  the scene beat rather than decorate it.
- Vary shot scale and composition to sustain rhythm while preserving geography.
- Keep cuts and transitions clear; maintain screen direction and prop continuity.
- Use clean, legible typography only for source-defined text. Keep it brief and
  inside safe margins; never cover faces or critical action.
- Avoid extreme hand, finger, or facial close-ups. Avoid duplicating one line of
  copy across multiple on-screen text treatments.
- Favor clean silhouettes, controlled color, coherent lighting, and finished
  backgrounds over clutter or generic effects.

## Audio and Language

- Use the storyboard's language, point of view, dialogue, narration, SFX, and CTA.
- Keep speech natural and readable at the intended pace. Do not add audio facts
  or music cues not present in the source or task.
- Keep narration, SFX, music direction, and the final image compatible with the
  source-defined scene mood and episode ending.

## Portable Output Default

The external agent produces one `output/episodeN.html` file. Put episode CSS in
one inline `<style>` block and episode JavaScript in one inline
`<script type="module">` block. Import only the supplied `BaseEpisode.ts` using
the relative path fixed by `prompts/PROMPT.md`. Do not emit separate JS/CSS files.
