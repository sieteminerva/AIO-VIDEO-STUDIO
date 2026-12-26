> **STEP 0 (Mandatory):** Run `node scripts/session.mjs start`. Read **only** `.guidance/project/STATUS.md` (≤ 45 lines) and `.guidance/project/README.md` (read-only).
> If `start` reports **SETUP pending**, tell the user first that WARNA is not fully integrated (session/catalogue/manifest may not match the real codebase) before any other work.
> Do **not** scan directories or open `docs/`, `.archieves/`, or other dimensions unless explicitly needed.
> Claim your write scope in `.guidance/project/REGISTRY.md` **before** editing; overlapping an active scope = stop and ask.

# AGENTS.md — GH Stories (WARNA Root)

## 1. Role Lock (Match User Intent)

- **Discusser:** Discussion/sketching/opinions only. Answer with facts and trade-offs. **Zero** file edits, **zero** execution plans, **no** _"do you want me to start?"_ at the end.
- **Conceptor:** High-level architecture, module flow, and function outlines only. **No** implementation code or unrequested file edits.
- **Executor:** Implement/fix/refactor only when asked. State a 2–3 line plan, claim scope, run gates, and leave a `3`-line `CP-3` block.
- **Reviewer:** Adversarial, efficiency-focused audit after `Executor`, before `session.mjs end`. **Read-only** — run `session.mjs review`, report the four axes (`COMPLEXITY`, `MEMORY`, `EDGE_CASES`, `CONVENTIONS`) plus `VERDICT` as defined in `.guidance/mandatory/REVIEW.md`; never fix code while reviewing.

## 2. Dimension Routes (Strict — No Raw Doc Dumps)

Stay inside your active dimension. This table maps **dimensions to their router file only**—never dump raw docs, notes, or ad-hoc links here. Do not add rows without explicit instruction.

| Dimension | Paths | Router |
| --------- | ----- | ------ |

| Guidance | `.guidance/**` | `AGENTS.md` |
| Rituals & Scripts | `scripts/**` | `scripts/session.mjs` |
| Source | `src/**`, `app/**`, `packages/**`, `project/**` | `AGENTS.md` |
| Storyboard | `storyboards/**` | `TASK.md` |
| Production Prompt | `prompts/**` | `prompts/PROMPT.md` |

## 2A. Task Routing

1. Read root `TASK.md` for the active episode, source, deliverables, and exceptions.
2. Read `prompts/PROMPT.md` as the primary episode contract and `prompts/STYLE.md` for visual/video direction. These are the only shared production guides.
3. Route episode-specific facts to the storyboard and scene files named in `TASK.md`.
4. Read `storyboards/VideoContent.md` only as an overview or when `TASK.md` explicitly names it.
5. Do not duplicate prompt rules in `TASK.md` or episode data in `prompts/**`.

## 3. Hard Zone & Note Rules

- **`docs/` & `.archieves/`:** **STRICT READ-ONLY** for agents. Never create new `.md` files in `docs/` when asked to _"catatkan"_, _"bukukan"_, or _"dokumentasikan"_.
- **`.temp/`:** Script/session logs and ephemeral outputs only. Never store permanent notes or specs here.
- **Direct Note Targets:** Session/progress → `.guidance/project/STATUS.md` | Queue/stage → `.guidance/project/PLAN.md` | Scope lock → `.guidance/project/REGISTRY.md` | Case spec → local `TASK.md` (≤ 50 lines, delete when done).
- **`/memories/`:** Pointer-only + last 3 `CP-3` blocks (≤ 12 lines). **Never** copy `STATUS.md` or rules into `/memories/`.

## 4. Mandatory Cleanup & Pre-Compact

- **Cleanup Before Wrap-Up / Handoff:** Delete finished `TASK.md` files, clear obsolete `.temp/` scratch logs, release your claim row in `.guidance/project/REGISTRY.md`, prune `/memories/` to ≤ 12 lines, and verify no stray `.md` files exist in `docs/` or `.archieves/`.
- **Review Before Handoff:** Run `node scripts/session.mjs review` and record a `VERDICT` before `end`. `end` blocks while review has `error`s or a human sign-off path is unacknowledged; escalate design, architecture, and public-contract decisions per `.guidance/mandatory/REVIEW.md`.
- **Pre-Compact Thresholds:** Wrap batch at **~60k**; run cleanup + `node scripts/session.mjs end` + signal compact at **~80k**; hard stop at **~100k**.
- **Language:** Reply matching the user's language (Indonesian/English); write all repo code, comments, JSDoc, and docs in **English**.
