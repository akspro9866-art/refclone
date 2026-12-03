# Stage skill matrix and Wave-2 module contract

Split out of `AGENTS.md` so that file stays to the non-negotiables and the gate
sequence. `AGENTS.md` links here for the per-stage skill-loading protocol and the
planned Wave-2 module contract.

## Stage-by-Stage Skill Loading Protocol (`.qoder/skills/` & `.agents/skills/`)

When running in `--mode motion-transfer` (Creative SaaS Mode) or executing stage-gated motion compilation, load the canonical skills from `.qoder/skills/<skill>/SKILL.md` (mirrored byte-for-byte in `.agents/skills/<skill>/SKILL.md`):

| Pipeline Stage | Required Skills to Load | Primary Responsibility & Output |
| :--- | :--- | :--- |
| **Stage 0 / 1: Brand & Ingest** | [`brand-intake`](../.qoder/skills/brand-intake/SKILL.md), [`reanimate`](../.qoder/skills/reanimate/SKILL.md) | Generate/load `brand.md` + `MOTION.md`; capture live SaaS URLs on a virtual clock (`scripts/capture.ts`, `scripts/gl.ts`) and fit `cubic-bezier` / `spring` curves (`scripts/easing.ts`). |
| **Stage 2: Choreography & Mixing** | [`mix-and-match`](../.qoder/skills/mix-and-match/SKILL.md), [`motion-design-skill`](../.qoder/skills/motion-design-skill/SKILL.md), [`canonical-motion-moves`](../.qoder/skills/canonical-motion-moves/SKILL.md), [`apple-launch-film`](../.qoder/skills/apple-launch-film/SKILL.md), [`antigravity-design-expert`](../.qoder/skills/antigravity-design-expert/SKILL.md), [`motion-design`](../.qoder/skills/motion-design/SKILL.md) | Cross-pollinate 2–3 references into `motion-transfer-spec.json` (`schemas/motion-transfer-spec.schema.json`); route timing/easing through [`director/choreography.md`](../.qoder/skills/motion-design-skill/director/choreography.md) and [`reference/timing-easing-tables.md`](../.qoder/skills/motion-design-skill/reference/timing-easing-tables.md). |
| **Stage 3 / 4: Procedural Compilation & Color** | [`color-motion`](../.qoder/skills/color-motion/SKILL.md), [`kinetic-typography-skills`](../.qoder/skills/kinetic-typography-skills/SKILL.md), [`data-animation-skills`](../.qoder/skills/data-animation-skills/SKILL.md), [`motion-graphics`](../.qoder/skills/motion-graphics/SKILL.md) | Compile `_mg` scenes using procedural `rig_builders.ts` (`buildControllerNull`, `buildAutoSizingPill`, `buildNinePointRoundedCard`, `buildProximityFieldDuplicator`), `cat15` soft-cell/marker-sync rigs, and `OKLCH` color interpolation. |
| **Stage 5 / 6: QA, Critique & Audio** | [`review-loop`](../.qoder/skills/review-loop/SKILL.md), [`director-gate-check`](../.qoder/skills/director-gate-check/SKILL.md), [`motion-design-critique`](../.qoder/skills/motion-design-critique/SKILL.md), [`shot-composition`](../.qoder/skills/shot-composition/SKILL.md), [`sound-design`](../.qoder/skills/sound-design/SKILL.md) | In `--mode motion-transfer`, evaluate beat-indexed contact sheets against `review-loop` and the 5 Studio Director Quality Gates (`>= 0.70s` readability holds, `5%`/`10%` safe margins, zero collisions), and master `-14 LUFS` audio cues. |
| **Stage 0 / 1: Brand & Ingest (Wave-2)** | [`chaojifeng-video-design`](../.qoder/skills/chaojifeng-video-design/SKILL.md), [`xiaoma-studio`](../.qoder/skills/xiaoma-studio/SKILL.md), [`framewright`](../.qoder/skills/framewright/SKILL.md) | Ground every SaaS feature claim, version number and pain-point hook in a line-numbered source ledger (`scripts/product_ledger.py`); slice `.ai`/`.pdf` brand sheets into isolated SVGs (`engine/split-logo.py`) and trace product photos into vector polygons (`scripts/trace.py`); hold the one-world contract that a frame is a pure function of `(frame, seed, width)` (`references/world.md`). |
| **Stage 2: Choreography & Mixing (Wave-2)** | [`motion-craft`](../.qoder/skills/motion-craft/SKILL.md), [`open-video-harness`](../.qoder/skills/open-video-harness/SKILL.md), [`motion-launch-videos`](../.qoder/skills/motion-launch-videos/SKILL.md), [`capsule-cinema`](../.qoder/skills/capsule-cinema/SKILL.md) | Pick asymmetric storyboards `T001`–`T100` (`scripts/plan-motion.mjs`, `T031`–`T040` for SaaS) and 3D card/grid patterns; choose shot motion from the 75 shot/seam recipes and 24 shot-grammar cards (`recipes/shot/`); apply the 13 launch engines' four-words-per-beat rules and closed-form multi-spring math (`shared/core.js`); reuse validated capsule recipes (`capsules/*.capsule/`). |
| **Stage 3 / 4: Procedural Compilation & Color (Wave-2)** | [`motion-canvas`](../.qoder/skills/motion-canvas/SKILL.md), [`motion-canvas-agent`](../.qoder/skills/motion-canvas-agent/SKILL.md), [`animation-basics`](../.qoder/skills/animation-basics/SKILL.md), [`claude-video-kit`](../.qoder/skills/claude-video-kit/SKILL.md) | Compile reactive signal/dependency-graph animation and programmatic timeline scrubbing; plan every scene as a `Text / Screen / Motion` flow sheet through the 3-agent editorial kit (`.claude/agents/motion-director`, `motion-designer`, `video-editor`) and its 9 skills, with `film-taste` as the baseline. |
| **Stage 5 / 6: QA, Critique & Audio (Wave-2)** | [`open-video-harness`](../.qoder/skills/open-video-harness/SKILL.md), [`xiaoma-studio`](../.qoder/skills/xiaoma-studio/SKILL.md), [`capsule-cinema`](../.qoder/skills/capsule-cinema/SKILL.md) | Run the vision-free static lint (`engine/lint.mjs`, `engine/fontcheck.py`) before spending vision tokens; apply the `bin/vh check` checklist and fresh-context reviewer (`gate` / `desk`); repair a failed shot individually through the capsule single-shot rework protocol (`bin/vh patch`) without re-rendering untouched scenes. |

Wave-2 rows load **in addition to** the base skills of the same stage. The installed copies are lean (heavy media excluded); full upstream sources remain in `wave2-sources/` and each wrapper `SKILL.md` says what was left out. `DECISIONS.md` / `LESSONS.md` are runtime artifacts `bin/vh` creates per project, not repository files.

## Wave-2 modules

The Phase-4 Wave-2 integration adds the modules below (planned paths — the refclone
integration agent owns their implementation; other stages code against this contract).
Each `.mjs` wrapper owns schema validation and hash-keyed `jobs/` writes; the `vendor/`
scripts are byte-copies of the upstream engines, never rewritten in place.

| Module (planned path) | Adopted from | Responsibility |
| :--- | :--- | :--- |
| `src/ingest/split-logo.mjs` + `vendor/wave2/xiaoma-studio/split-logo.py` | xiaoma-studio `engine/split-logo.py` | Slice `.ai`/`.pdf` brand sheets into clean, isolated SVG assets. |
| `src/ingest/photo-trace.mjs` + `vendor/wave2/framewright/trace.py` | framewright `scripts/trace.py` | Trace raster product photos into stylized vector polygon layers for Cavalry. |
| `src/ingest/product-ledger.mjs` + `vendor/wave2/chaojifeng-video-design/product_ledger.py` | chaojifeng-video-design `scripts/product_ledger.py` | Cross-check every feature claim, version number and opening hook against line-numbered source code. |
| `src/design/capsule-recipes.mjs` + `vendor/wave2/capsule-cinema/*.capsule/` | capsule-cinema `capsules/*.capsule/` | Load and validate portable Capsule Recipes (contracts, recipes, quality gates) as reusable design presets. |
| `src/design/edit-list.mjs` + `vendor/wave2/OpenVideoHarness/EDIT.md` | OpenVideoHarness `bin/vh edit` / `bin/vh patch` | The resumable multi-entry `edit.json` animatic/slate contract; re-render and patch a single modified shot without rebuilding the scene. |
| `src/design/morph-equalize.mjs` | svg-path-commander `equalizePaths` | Normalize any two SVG icons/UI states to identical cubic-bezier segment counts before Cavalry's Shape Morph modifier. |
| `src/vision/static-lint.mjs` + `vendor/wave2/xiaoma-studio/lint.mjs`, `fontcheck.py` | xiaoma-studio `engine/lint.mjs` + `engine/fontcheck.py` | Vision-free determinism, contrast, text-overlap and frozen-font-weight checks before vision tokens are spent. |
| `src/vision/geometry-inspect.mjs` + `vendor/wave2/motion-craft/inspect-motion.mjs` | motion-craft `scripts/inspect-motion.mjs --geometry` | Screen-space safe-zone and C1 camera bounding-box inspection of compiled scenes. |
| `src/pipeline/qa.mjs` (loopcheck + checklist gates) + `vendor/wave2/motion-launch-videos/render.mjs`, `vendor/wave2/OpenVideoHarness/CHECKLIST.md` | motion-launch-videos `shared/scripts/render.mjs loopcheck`; OpenVideoHarness `bin/vh check` | Mathematically verify pixel-exact hold loops and velocity-smooth cycle loops; run the 20-point contact-sheet checklist and the fresh-context 8-point reviewer (`CHECKLIST.md`). |

Frame purity can be verified headlessly at any stage: the stallion mock bridge exposes a
`determinism-check` payload type that evaluates a submitted frame function in 7 orders
(forward, backward, seeded shuffle, after-previous, after-other-width, after-sweep, fresh
context) and lints the source for `Math.random` / `Date.now` / frame-order state.
