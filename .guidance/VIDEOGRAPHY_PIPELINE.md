# AIO-WARNA Video/Image Generation Pipeline & Structure Guide

> **AIO = "Automating Input Output"** — Modular zero-dependency architectural standard for AI-driven content generation automation.

## 1. Folder Structure Concept

Every vertical content series project (such as _GH Stories_ 9:16) is structured hierarchically so that it can be parsed directly by AI agents or automation scripts (Python/Node.js) to generate images and videos.

```text
root/
├── storyboards/
│   ├── Episode1/
│   │   ├── Storyboard_Ep1.md       # Ringkasan naratif episode
│   │   ├── references/             # Karakter, asset style guide, & referensi visual
│   │   ├── raw/                    # Hasil generate AI mentah (scene_01_raw.mp4 / .png)
│   │   ├── audio/                  # Stem audio: Voiceover (VO), SFX, & background music
│   │   ├── scene_01.md             # Detail scene 1 (Prompt + VO + Metadata)
│   │   ├── scene_02.md             # Detail scene 2
│   │   └── ...
│   ├── Episode2/
│   │   └── ...
├── src/                            # File project editor video & script automation
│   ├── Episode1/
│   │   ├── project.json            # Timeline sequence metadata / project config
│   │   └── export/                 # Video hasil render akhir (.mp4)
│   └── Episode2/
```

## 2. `scene_N.md` Standard Format

Every scene file must adhere to the structure below to be ingested by generator APIs (Midjourney, DALL-E, Sora, Runway, etc.):

```markdown
# Episode X — Scene YY: [Short Scene Title]

## Visual Prompt (Stable Style)

> "2D minimalist hand-drawn stickman cartoon on textured off-white paper background, expressive black ink lines, subtle warm amber and teal accents, clean flat 2D animation style, [Specific action/character description]"

## Narration / Voiceover (POV)

- **Audio:** "[First-person narration text]"
- **Duration:** [X seconds]

## Technical Metadata

- **Aspect Ratio:** 9:16
- **Camera/Motion:** [Static / Pan / Zoom in]
- **Transition:** [Cut / Fade]
```

## 3. Reusability Guide for Similar Projects

1. **Manifest Initialization:** Register content directories in `.guidance/manifest.json`.
2. **Episode Splitting:** Transform master episode documents (`Storyboard_Ep*.md`) into the `storyboards/EpisodeN/scene_01.md` file structure.
3. **API Automation:** Build reader scripts for `scene_*.md` files to extract _Visual Prompt_ sections and dispatch them automatically to AI image/video generator endpoints.
