# Active Task

- Task: Portable episode generation
- Episode: `{{EPISODE_NUMBER}}`
- Story mode: `bulk_story` or `scene_based`
- Story input: attached `STORY.md`
- Target duration: `{{DURATION_SECONDS}}` seconds
- Scene count: `auto` or `{{SCENE_COUNT}}`
- Visual reference: attach exactly one `REFERENCE.jpg`, `.png`, or `.svg`
- Style rules: attached `STYLE.md`
- Base class: attach `prompts/BaseEpisode.ts` as `BaseEpisode.ts`
- Output: exactly `output/episode{{EPISODE_NUMBER}}.html`
- Output format: inline `<style>` and inline `<script type="module">`; no companion files
- Exceptions: `none`
- Complete when:
  - Story facts and scene timing match the supplied story input
  - Episode class extends the supplied `BaseEpisode.ts`
  - Reference image is followed for consistent environment design
  - The single HTML contains a 9:16 preview and all episode CSS/JavaScript inline
  - No repository or unprovided documents are required by the external agent

Use `prompts/PROMPT.md` as the main agent instruction and `prompts/TEMPLATE.md`
as the per-episode task sheet. This root task is a portable input specification,
not an instruction to edit or register files in the repository.
