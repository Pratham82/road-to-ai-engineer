# Phase 0 — Python for AI: skill map

Mastery per subskill, from the phase [README](README.md). Updated by `/log-session`; read by `/study-session` and `/checkpoint-quiz`. Say `show progress` in a session to see it as bars.

**Levels:** – unrated · 0 unaware · 1 heard of it · 2 can follow along · 3 can do with help · 4 can do independently · 5 can teach it and handle edge cases

**Rules:** a level goes up only after 2+ independent checks, at least one of them recall on a later day. A failed review lowers it by one. The diagnostic sets provisional starting levels. Every subskill must reach 4 before the checkpoint quiz.

| Subskill | Level | Last checked |
|---|---|---|
| Type hints & dataclasses | – | |
| Iterators & generators | 1 | 2026-12-25 |
| Decorators & context managers | 2 | 2026-12-18 |
| Virtual envs & packaging | 2 | 2026-12-18 |
| AsyncIO basics | 1 | 2026-12-18 |
| APIs, JSON & tool-calling patterns | – | |
| NumPy vectorization | 0 | 2026-12-18 |
| Pandas dataframes | – | |
| Matplotlib plotting | – | |
| Jupyter workflow | – | |

## Evidence log

One line per check: `YYYY-MM-DD: what he did (unaided / with help / diagnostic / review pass / review fail)`.

### Type hints & dataclasses

- (none yet)

### Iterators & generators

- 2026-12-18: diagnostic. Predicted `start, made g, 1, 2, g`: did not know calling a generator function runs no body code, or that one `next()` stops at the first `yield`. Provisional 1.
- 2026-12-25: with help. After teaching, got the `made g` / `start` order after one narrower question; confirmed the rest by running the code.
- 2026-12-25: with help. Predicted `start, 1, middle, 2, end` correctly; needed a nudge to say the third `next()` raises `StopIteration`.
- 2026-12-25: with help. Got the `for`-loop output (`... end, after loop`) himself but could not explain why it doesn't crash; explained after 2 tries.
- 2026-12-25: unaided after running. Explained that a reused generator is exhausted and fixed it with a fresh `g = count()`. Level stays 1 until recall on a later day.

### Decorators & context managers

- 2026-12-18: diagnostic. Knew the wrapper uppercases the result; answer muddled ("prints hi sam but ... capitalize"); did not say that `greet` now points to `wrapper`. Provisional 2.

### Virtual envs & packaging

- 2026-12-18: diagnostic. Knows to create a venv and install there, knows uv exists; gave no concrete commands and no reason not to install into system Python. Provisional 2.

### AsyncIO basics

- 2026-12-18: diagnostic. Estimated 3 s (actual 2 s); proposed fix was changing the argument to `fetch(1)` rather than running both concurrently. Knows `await` syntax only. Provisional 1.

### APIs, JSON & tool-calling patterns

- (none yet)

### NumPy vectorization

- 2026-12-18: diagnostic. "I don't know" for `np.array * 2 + 1` vs `list * 2`. Provisional 0.

### Pandas dataframes

- (none yet)

### Matplotlib plotting

- (none yet)

### Jupyter workflow

- (none yet)
