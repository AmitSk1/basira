---
name: quality-loop
description: Use to check the Basira app before delivery or merge - rounds of code, lesson-content, quiz and screen testing, fixing and re-testing until a round finds nothing serious.
---

# Quality loop for Basira

Adapted from the owner's quality loop for another app. Read `CLAUDE.md` and `BASIRA-Pilot.md` first; their rules win over this file. The owner is not technical: report in simple Hebrew, with what a learner would experience.

## Mode
- **Check** (default): report problems, change nothing.
- **Check and fix**: only when the owner asked for fixes. Work on a branch and open a pull request. Never merge or deploy.

Scope is the change being shipped (a branch or pull request), or the whole app when asked.

## One round
1. **Automatic checks.** Type check, lint, unit and content tests, browser tests, then a clean production build. Commands are in `package.json`. Record each failure with its output, including intermittent ones.
2. **Code.** Read the change and whatever it touches. Look for wrong results, lost progress, broken or outdated saved data in the browser, and missing error handling.
3. **Content.** Verse ranges have no gaps or overlaps. Every quiz question has four options, exactly one correct, and an explanation for each option. Every quote and note has a surah, verse and page. Arabic matches the verified source. Translation, paraphrase, tradition and the course's own view are kept apart. Never fill a gap with invented text or sources: report it.
4. **Private material.** No scan, page image or long extract of the book in the site bundle, in `public/`, or in new commits.
5. **Use it like a person**, in a real browser at 390 and 1440 wide, light and dark, and look at every screenshot:
   - a new learner from the home screen through a first lesson and its quiz
   - someone who refreshes, leaves and comes back: position, saved words and mistakes are still there
   - opening a source from quiz feedback and returning to the same feedback
   - hiding and showing the transliteration, opening notes and word cards
   - right-to-left layout, mixed Hebrew, Arabic and numbers, vowel marks that are not clipped
   - the console, sideways scrolling, tap targets under 44px, keyboard focus, and an axe-core accessibility scan
6. **Prove it.** Reproduce each finding before reporting it. Mark anything seen only in code as not reproduced.

## Fixing (check and fix mode)
Serious problems first. For each: write a test that fails, make the smallest fix, see the test pass, commit. Undo a fix that breaks something else. If a fix needs a product or content decision, ask the owner instead of guessing.

## Repeat
Run another round on the changed areas and what depends on them. Stop when a round finds nothing serious, or after 2 fix rounds. Then run the full checks once more and say what is still open.

## Report
Lead with whether it is ready. List problems by severity: what the learner experiences, how it was confirmed, the proposed fix. Say what was not checked. Browser emulation is not a real phone, so always name that gap.
