---
name: design-director
description: Coordinates UI/UX design work — audits, redesigns, polish, animation, mobile/responsive, design reviews, premium or Apple-inspired interfaces, component redesign and visual consistency. Use when the user asks for UI design, UX improvements, a new screen, redesign, visual polish, animation, mobile optimization or a design review. Modes: audit | redesign [screen] | polish [screen] | animate [component] | mobile | review | full.
argument-hint: "audit | redesign <screen> | polish <screen> | animate <component> | mobile | review | full"
---

# Design Director

Request: `$ARGUMENTS` (Codex: the words after `$design-director`). No mode → ask which one, offering the list above.

## Always first (cheap)
1. Read `PRODUCT.md`, `DESIGN.md` (A = current, B = target), `TASKS.md`. If missing, run impeccable `init`/`document` instead of guessing.
2. Read only the files for the named screen/component.
3. Screenshot the current state once (playwright-cli or the project's e2e screenshots) at 390×844; add 375/430 for layout work.

## Modes → tools (use only what the mode lists)
| Mode | Do | Tools |
|---|---|---|
| `audit` | Score + prioritized findings into `DESIGN_REVIEW.md`. No code edits. | impeccable `audit` + `detect` |
| `redesign <screen>` | Direction → spec → acceptance criteria → implement/delegate → verify. Refinement keeps identity; true redesign replaces look and updates DESIGN.md B. | frontend-design (direction), ui-ux-pro-max (only if palette/type research needed), impeccable `shape`/`critique` |
| `polish <screen>` | Spacing, type, states, micro-interactions; keep identity. | impeccable `polish` (+`typeset`/`layout` if needed) |
| `animate <component>` | Purposeful 150–250ms motion, reduced-motion fade. | impeccable `animate` |
| `mobile` | 375/390/430 checks, thumb zone, touch ≥44, safe areas, RTL. | impeccable `adapt`, playwright-cli viewports |
| `review` | Critique the latest diff/screens vs DESIGN.md and acceptance criteria. | impeccable `critique`; code: `/code-review` (Claude) or `/codex:review` (Codex plugin, read-only) |
| `full` | audit → plan (top 5 issues) → implement in batches → verify. Confirm scope with the user before coding. | as above, sequentially |

## How to actually invoke each tool
Naming a skill here does NOT run it. Invoke it explicitly, and only the ones the mode needs:
| Role | Tool | Claude Code | Codex |
|---|---|---|---|
| Coordination | design-director | `/design-director <mode>` | `$design-director <mode>` |
| UX research, palettes, type, patterns | ui-ux-pro-max | Skill `ui-ux-pro-max`, or `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain <ux\|style\|color\|typography> -n 3` | `$ui-ux-pro-max` |
| Creative direction (new screens/redesign) | frontend-design | `/frontend-design:frontend-design` | — (Claude only) |
| Critique, audit, polish, animate, adapt, harden | impeccable | `/impeccable <command> [target]` | `$impeccable <command> [target]` |
| Screenshots, viewports, flows | playwright-cli | `playwright-cli open <url>` → `resize <w> <h>` → `screenshot` | same CLI |
| Implementation, tests, independent review | Codex | `/codex:rescue --background <task>`, `/codex:status`, `/codex:result`, `/codex:review` | n/a |

## Delegation (Claude only)
Implementation touching ≥3 files or mechanical refactors → write a short Codex task (goal, files owned, acceptance criteria, test commands), record it in `TASKS.md`, then hand off (`/codex:rescue --background …` or the laptop runner). Small tweaks: do them yourself.

## Conflict prevention
Before editing or delegating: `git status`, check `TASKS.md`. Never edit files another agent owns in an open task. Parallel work → separate git worktree/branch. Record owner + files in `TASKS.md` before handoff; mark done after verification.

## Verify
Run the project's tests (`CLAUDE.md`, `package.json`), re-screenshot only changed screens, compare against acceptance criteria, update `DESIGN_REVIEW.md`. RTL check on every UI change: `dir=rtl`, logical properties, icons/chevrons mirrored, numbers in `<bdi>`/`dir=ltr`, no clipped Hebrew. Max 2 fix cycles; then stop and report. Report before/after screenshots. Say "browser emulation", never "tested on device", unless the user tested it.

## Final report (Hebrew, simple, for the owner)
What changed (1–3 lines) · screenshots before/after (state: browser emulation) · tests run + results · what is NOT verified · next decision for the owner.

## Token rules
Read only named files; screenshot only changed screens; one skill per purpose; no review loops; short handoffs (goal, files, acceptance, commands).

## Guardrails
No commit/push/deploy without explicit request. No business-logic, DB or auth changes inside design tasks. Basira's look comes from BASIRA-Pilot.md until DESIGN.md exists — don't carry over the look of other projects.
