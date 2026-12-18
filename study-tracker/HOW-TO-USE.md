# How to use this tracker day to day

About an hour a day. Open Claude Code in the repo root (the root `CLAUDE.md` loads the tutor rules automatically), then follow the loop below.

## The daily loop

1. **Start:** run `/study-session`.
   - **Warm-up (about 5 min):** 1-2 surprise questions on earlier concepts that are due in [REVIEW.md](REVIEW.md).
   - **First day of a phase:** a short diagnostic, 3-5 questions with no teaching, to place you on the phase's skill map so you skip what you already know.
   - **Lesson:** Claude teaches the lowest-level subskill one 20-30 minute chunk at a time. For new material it explains first (intuition, math with numbers first, code). For things you can reason out it teaches mostly by asking questions.
2. **Answer the check questions, one at a time.** Claude waits for each answer. If you are wrong, you get a narrower question first, and an explanation after 2 tries. A wrong answer is the point.
3. **Do the practice problems** for any math concept. Put working in `exercises/`.
4. **Wrap up:** run `/log-session`. Claude adds a row to the daily log in [PROGRESS.md](PROGRESS.md), writes a note in `phase-N-.../notes/YYYY-MM-DD-topic.md`, updates the phase's `SKILL-MAP.md`, and schedules reviews in `REVIEW.md`.
5. **End of phase:** run `/checkpoint-quiz` once every subskill is at level 4. Claude quizzes you against that phase's `CHECKPOINT.md` with fresh questions and one combined problem. Only when every box is ticked does the phase turn ✅.

## Levels and reviews

Each phase's `SKILL-MAP.md` rates every subskill 0-5: 0 unaware · 1 heard of it · 2 can follow along · 3 can do with help · 4 can do independently · 5 can teach it.

- A level goes up only after 2 separate checks, one of them recall on a later day. Getting it right straight after being told doesn't count.
- A failed review lowers the level.
- Reviews come back after 1, 3, 7, 14, then 30 days. A miss resets to 1 day. This is what keeps Phase 1 math alive in Phase 3.

The questioning style is adapted from Jane Street's `socratic-tutor` skill, added on top of this tracker, not replacing it.

## Skills

| Command | When | Writes to |
|---|---|---|
| `/study-session` | Start of every session | nothing (teaches); sets a phase to 🟦 on first start |
| `/log-session` | End of every session | `PROGRESS.md`, `notes/`, `exercises/`, `SKILL-MAP.md`, `REVIEW.md` |
| `/checkpoint-quiz` | When a phase feels done | `CHECKPOINT.md` quiz log, `PROGRESS.md` status |

The skills live in `.claude/skills/`. Edit them if the routine should change.

## Where things go

| What | Where |
|---|---|
| What to study | `phase-N-*/README.md` |
| Books and courses | [docs/curated-resources.md](docs/curated-resources.md) |
| Your notes | `phase-N-*/notes/YYYY-MM-DD-topic.md` |
| Practice and notebooks | `phase-N-*/exercises/` |
| Phase project and write-up | `phase-N-*/project/` |
| Exit criteria and quiz log | `phase-N-*/CHECKPOINT.md` |
| Mastery levels per subskill | `phase-N-*/SKILL-MAP.md` |
| Spaced-review schedule | [REVIEW.md](REVIEW.md) |
| Status and daily log | [PROGRESS.md](PROGRESS.md) |

## Ground rules

- Phases go in order; no starting the next one until the checkpoint is fully ticked.
- No new resources beyond the curated list. A tempting new topic is a detour; Claude will say so and bring you back.
- Weak at math? Say "slower" or "another example". Claude should always show worked steps with numbers first.
- Commit on a branch as `phase-N: <what you learned or built>` and open a PR.

## Quick prompts

- "Start today's session" or `/study-session`
- "show progress" (skill map as bars)
- "harder" / "easier"
- "just tell me" (skip the questioning for one item)
- "Slower, show the numbers again"
- "Quiz me on what we did yesterday" (before starting new material)
- "Log this" or `/log-session`
- "Am I ready for the next phase?" or `/checkpoint-quiz`
