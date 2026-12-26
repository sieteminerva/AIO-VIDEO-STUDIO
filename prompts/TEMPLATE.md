# Episode Task Sheet Template

Copy this file as `TASK.md` and fill in each field. Provide it to the agent with
`STORY.md`, one `REFERENCE.{jpg|png|svg}`, `STYLE.md`, and `BaseEpisode.ts`. Paste
`prompts/PROMPT.md` as the agent's instructions. Do not attach the repository.

```yaml
episode: N
title: ""
story_mode: bulk_story # bulk_story or scene_based
target_duration_seconds: 58
scene_count: auto # auto or an exact integer
output: output/episodeN.html
language: Indonesian
exceptions: none
```

For `bulk_story`, the agent segments the supplied complete story into visual
scenes. For `scene_based`, it preserves the supplied scene boundaries. In both
modes, all source facts and the target duration must be preserved; see
`prompts/PROMPT.md` for the output and validation contract.
