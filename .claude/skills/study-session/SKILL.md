---
name: study-session
description: Start or resume today's roughly 1-hour AI-engineering study session in the study tracker. Use when the user says "start today's session", "continue", "next lesson" or "what's next".
---

# Study session

Run one study session for the current phase, following the teaching rules in the root `CLAUDE.md` (including "Teaching modes and mastery tracking").

## Steps

1. Read `study-tracker/PROGRESS.md`. The current phase is the one marked 🟦; if none, it is the first ⬜ phase and you should mark it 🟦 with today's date after confirming with the user. Read the last 3 rows of the daily log to see where he stopped.
2. Read that phase's `README.md`, `CHECKPOINT.md`, `SKILL-MAP.md` and the matching section of `study-tracker/docs/curated-resources.md`. Look in `notes/` to see which concepts already have notes.
3. **Warm-up review (about 5 minutes).** Read `study-tracker/REVIEW.md`. Ask 1-2 questions on items whose next review date is today or earlier, oldest first, one at a time, without announcing which topic is coming. Prefer a new angle over repeating the question he saw last time. Note pass/fail for `log-session`. Skip if nothing is due.
4. **Diagnostic (first session of a phase only, when every subskill in `SKILL-MAP.md` is still unrated).** Tell him you will ask a few questions to see what he already knows. Ask 3-5 questions, one at a time, spanning easy to hard and covering the subskills. Teach nothing until it is done. Then propose starting levels for the skill map (record them via `log-session`) and a starting subskill; he may override. Diagnostic levels are provisional: they count as one check, not two.
5. Pick the **next subskill to work on**: the lowest-level subskill in the current phase, in the README's topic order when tied. Do not skip ahead or pull from another phase. If he asks about something outside the phase, say it is a detour and offer to park it.
6. Say in one line what today's 1-hour plan is (warm-up, then 2 or 3 chunks of 20-30 minutes) and which curated resource, if any, goes with it.
7. Teach **one chunk at a time**, in the mode the subskill's level calls for:
   - **Explain-first** (level 0-1, or underivable material): intuition, then math (numeric example first, every step shown), then code. Define jargon on first use.
   - **Ask-first** (level 2+): lead with questions that make him predict, explain, spot a flaw or apply the idea; explain briefly only what he cannot derive.
   Link the concept to tools he already uses (tokens, context windows, sampling, RAG, agents). Where useful, set a small code exercise and check its real output.
8. End each concept with 2-3 check questions, **one at a time; stop and wait for each answer**. On a wrong answer, ask one narrower question; after 2 failed tries explain, then re-test from another angle. For math concepts also give 2-3 practice problems.
9. Honour his commands anytime: `show progress`, `harder`, `easier`, `slower`, `another example`, `just tell me`.
10. When the session ends, or he says he is done, run the `log-session` skill.

## Showing progress

Render the skill map like this (█ for filled, ░ for empty, two blocks per level):

```
Phase 0 — Python for AI                    overall: ████░░░░░░ 40%
---------------------------------------------------------------
Generators & iterators    [████████░░]  4/5
NumPy vectorization       [██████░░░░]  3/5  <- current focus
AsyncIO basics            [██░░░░░░░░]  1/5
---------------------------------------------------------------
```

Overall = sum of levels ÷ (5 × number of subskills).

## Rules

- No new resources beyond `curated-resources.md`.
- Never answer your own check questions or move on without his answers.
- Do not raise a level in-session just because he got a question right after being taught; levels follow the rules in `CLAUDE.md`.
- Keep it to about an hour; stop at a clean boundary and say where tomorrow starts.
