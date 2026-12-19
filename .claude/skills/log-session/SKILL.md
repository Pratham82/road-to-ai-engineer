---
name: log-session
description: Record a finished study session in the study tracker (daily log, concept note, skill map, review schedule, progress status). Use when the user says "log this", "wrap up", "save today's session" or at the end of /study-session.
---

# Log session

Write down what actually happened in today's session. Record only what he really did and answered.

## Steps

1. Work out from the conversation: the phase, the concept(s) covered, the warm-up review results, any diagnostic results, whether he answered the check questions, and any shaky areas.
2. Append **one row** to the daily log table in `study-tracker/PROGRESS.md` (newest at the bottom): `| YYYY-MM-DD | Phase N | concept / chunk | yes / partly / no | short note |`. Replace the empty placeholder row if it is still there.
3. For each concept covered, create `study-tracker/phase-N-.../notes/YYYY-MM-DD-topic.md` containing: the intuition in his words, the worked numeric example, the key formula or code, his answers to the check questions, and anything he found shaky. Keep it short enough to re-read in 5 minutes. Do not overwrite an existing note; append a dated section instead.
4. Put any exercise or notebook he worked on in `exercises/`.
5. **Update the phase's `SKILL-MAP.md`.** For each subskill touched, add a line to its evidence log (date, what he did, unaided or with help). Change the level only as `CLAUDE.md` allows: a raise needs 2+ independent checks with at least one recall on a later day; a failed review lowers it by one. Diagnostic results set provisional starting levels. Update the "Last checked" date.
6. **Update `study-tracker/REVIEW.md`.**
   - Add each newly taught concept with interval 1 day, next review = tomorrow.
   - For each item reviewed today: on a pass, move the interval to the next step (1 → 3 → 7 → 14 → 30; stays at 30 after that) and set the next date; on a fail, reset to 1 day and note the gap.
7. Update the phase status in `PROGRESS.md` only if it changed: ⬜ to 🟦 when a phase starts (fill `Started`). Do not mark ✅ here; only `checkpoint-quiz` does that.
8. Show a short summary of what was written and where, including any level changes and what is due for review tomorrow. Commit on a branch with message `phase-N: <what he learned>` only if he asks.

## Rules

- Never invent answers, raise a level, or tick anything he did not earn.
- Dates use the user's timezone (Asia/Calcutta).
