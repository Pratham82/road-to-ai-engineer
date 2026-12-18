---
name: checkpoint-quiz
description: Quiz the user against the current phase's CHECKPOINT.md before he advances, log results, and update phase status. Use when the user says "checkpoint", "am I ready for the next phase" or "quiz me on the phase".
---

# Checkpoint quiz

Gate between phases. He advances only when every checkpoint item is passed.

## Steps

1. Read the current phase's `CHECKPOINT.md`, `SKILL-MAP.md`, and its `notes/` and `project/` folders. Read `study-tracker/PROGRESS.md` for the phase status.
2. **Readiness gate.** If any subskill in `SKILL-MAP.md` is below level 4, do not run the full quiz. Show the skill map, name the subskills to bring up, and stop. He may still ask to be quizzed on single items that are ready.
3. Go through the checkpoint items **one at a time**. For each: ask the question in your own words (a concrete numeric or code scenario, not a definition lookup), wait for his answer, then judge it honestly: pass, or retry with the specific gap named. Use questions he has not seen in sessions; this must be recall, not a repeat.
4. On a correct answer, push back at least once in the quiz ("are you sure? what about X?"); he should be able to defend it.
5. For items that require a project or hands-on work (for example a notebook), check that the work exists in `exercises/` or `project/` and review it rather than asking him to describe it. Where possible, have him run something and check the real output.
6. After each item, add a row to the **Quiz log** table in `CHECKPOINT.md`: date, item, short answer summary, result (pass / retry).
7. Tick an item's box only after a pass on a day **after** the topic was last taught. A retry stays unticked; offer a short re-teach, add it to `REVIEW.md` with a 1-day interval, and re-quiz it next session.
8. When every item is ticked, finish with **one integrative problem** that combines several of the phase's subskills. Passing it is required.
9. Then set the phase to ✅ in `PROGRESS.md` with the date, show the final skill map, summarise his 2-3 weakest areas (they stay in `REVIEW.md`), and tell him the next phase's starting point. Do not start the next phase in the same quiz. If anything is shaky, recommend extra time here instead of advancing.

## Rules

- Be strict. A vague answer is a retry. Never tick on his behalf. No flattery.
- Questions come from the checkpoint items only; no new topics.
