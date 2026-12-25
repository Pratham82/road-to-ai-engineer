# Generators

## The idea in my words

A generator is a function that can pause. Calling it runs **nothing**; it just gives me a paused cursor. Each `next()` runs the body up to the next `yield`, hands that value out and freezes. When there is nothing left it raises `StopIteration`.

- `count()` = start a **new** cursor from the top.
- `next(g)` = advance **this** cursor one step.
- A generator is single-use: once exhausted, it stays empty.
- A `for` loop calls `next()` for me and treats `StopIteration` as "done", so it stops quietly. A bare `next()` on an empty generator crashes.

Analogy: a paginated API cursor. Page 2 is never fetched unless I ask for it.

## Worked example

```python
def count():
    print("start")
    yield 1
    print("middle")
    yield 2
    print("end")

g = count()       # nothing printed
print(next(g))    # start, 1
print(next(g))    # middle, 2
print(next(g))    # end, then StopIteration crash (print gets no value)
```

Same thing in a `for` loop: `start, 1, middle, 2, end`, then the code after the loop runs. No crash.

Two generators vs one:

```python
g1 = count(); next(g1)   # start, 1
g2 = count(); next(g2)   # start, 1   (fresh cursor, starts again)
next(g1)                 # middle, 2  (resumes, no "start")
```

Reusing an exhausted generator in a second `for` loop prints nothing. Fix: `g = count()` again (or `for x in count():`).

## Why it matters for AI work

- Streaming LLM tokens (FastAPI `StreamingResponse` takes a generator).
- Reading huge files line by line instead of loading them whole.
- Batching documents for embedding calls; pipelines read → clean → chunk → embed. Only one item or batch is in memory at a time.
- Later: PyTorch `DataLoader` uses the same batching idea.

## My answers to the check questions

1. Diagnostic Q1 again: first said `start, made g after 2 sec`; then got `made g` before `start`; ran it to see `made g, start, 1`.
2. `start, 1, middle, 2, end` ✅; third `next()` → `StopIteration` (needed a nudge).
3. `for` loop: got the output, couldn't explain why no crash → `for` catches `StopIteration` as its stop signal.
4. Second loop on the same `g` prints nothing because `g` is exhausted ✅; fix with a fresh `g = count()` ✅.

## Shaky

- Why `for` doesn't crash on `StopIteration` (it catches it; bare `next()` doesn't).
- Kept mixing in timing/async ideas ("after 2 sec"): generators have nothing to do with time.
