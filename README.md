# GH Stories

GH Stories is a vertical short-form animation project. The default generation
workflow is portable: an external agent receives a small attachment bundle,
produces one preview HTML file, and does not need repository access.

## Main Workflow

### Generate Externally

Paste `prompts/PROMPT.md` as the agent instruction and provide exactly five files:

1. `TASK.md` - episode number, story mode, duration, and output constraints.
2. `STORY.md` - either a complete bulk story or an ordered scene-based storyboard.
3. One `REFERENCE.jpg`, `REFERENCE.png`, or `REFERENCE.svg` image.
4. `STYLE.md` - animation, video, and cross-episode environment direction.
5. `BaseEpisode.ts` - the class/API contract from `prompts/BaseEpisode.ts`.

The portable output is exactly `output/episodeN.html`, with CSS in an inline
`<style>` block and JavaScript in an inline `<script type="module">` block. The
HTML imports the supplied BaseEpisode using the relative path specified in
`prompts/PROMPT.md`. It is a staging preview, not an automatically integrated
player episode. A TypeScript-aware dev server may be needed to run it.

`prompts/TEMPLATE.md` is the task-sheet template. For `bulk_story`, the agent
segments the complete story into scenes. For `scene_based`, it preserves the
provided scene boundaries. In both cases the storyboard controls story facts and
the task controls target duration and scene-count policy.

### Integrate Into This Repository

Review the generated HTML, then adapt its episode data and renderer to the
repository's player architecture. Runtime source belongs under `player/`; episode
story remains under `storyboards/`. Integration, registration, and build checks
are a separate codebase task and are not part of portable external generation.

## Routing Map

| Path                           | Purpose                                           | Use                                              |
| ------------------------------ | ------------------------------------------------- | ------------------------------------------------ |
| `prompts/PROMPT.md`            | Primary portable agent instructions               | Paste as the external agent prompt               |
| `prompts/TEMPLATE.md`          | Per-episode task sheet                            | Copy and fill for each job                       |
| `prompts/STYLE.md`             | Visual/video quality and environment continuity   | Attach as the style spec                         |
| `TASK.md`                      | Current portable task input specification         | Copy/fill and attach to an external task         |
| `storyboards/`                 | Episode source storyboards and scene data         | Source for episode facts                         |
| `player/`                      | Vite player/editor and runtime TypeScript modules | Destination for later manual integration         |
| `prompts/BaseEpisode.ts`       | Shared episode class and API                      | Attach as the external agent's BaseEpisode input |
| `storyboards/EpisodeN/output/` | Integrated episode implementation artifacts       | Repository-side work after review                |

## Repository Layout

```text
prompts/
  BaseEpisode.ts
  PROMPT.md
  TEMPLATE.md
  STYLE.md
player/
  src/episodeRegistry.ts
  src/main.ts
storyboards/
  EpisodeN/
    Storyboard_EpN.md
    output/                 # integrated episode source, after review
```

## Rules of Authority

- STORY is authoritative for plot, dialogue, scene order, and episode facts.
- REFERENCE and STYLE define visual treatment and shared environment, not plot.
- TASK defines the job-specific mode, duration, and output constraints.
- BaseEpisode.ts defines the episode class API.
- The portable HTML default does not replace the player source architecture; it
  makes external generation easy to transfer and review before integration.
