# Stanford AI Agents Track

> A separate, optional thread that runs alongside the core Phase 0–5 sequence and
> ends at **CS 329Z: Engineering AI Agents**. It overlaps with the core phases but
> does not replace, reorder or change any of them. Progress on the core phases is
> still tracked in the [study tracker](../study-tracker/README.md).

## The order at a glance

| Step | Course | Role | Take it | Overlaps with |
|---|---|---|---|---|
| 1 | [CS224N](https://web.stanford.edu/class/cs224n/): NLP with Deep Learning | **Core**: meets the CS 329Z prerequisite | After Phase 2 | Phase 3 |
| 2 | [CS224U](https://web.stanford.edu/class/cs224u/): Natural Language Understanding | Optional: retrieval and evaluation depth | After CS224N | Phase 4 |
| 3 | [CS 329Z](https://cs329z.stanford.edu/): Engineering AI Agents | **Core: the main course** | After CS224N (and CS224U, if taking it) | Phases 4–5 |
| 4 | [CS224V](https://web.stanford.edu/class/cs224v/): Agentic AI | Optional: research-focused agent project | After CS 329Z | Phase 5 |
| 5 | [CS336](https://cs336.stanford.edu/): Language Modeling from Scratch | Optional: LLM internals deep dive | Last | Phases 3–4 |

**Short on time?** Take only steps 1 and 3. CS 329Z asks for *any one* of CS224N,
CS224U, CS224V or CS336, or an equivalent NLP background, so CS224N alone is enough.
The order of the optional courses is a recommendation, not a Stanford requirement.

## Before you start

CS224N expects the following, which the core sequence already covers:

- **Python** with NumPy → [Phase 0](personalized-ml-dl-ai/phase-0-python-for-ai.md)
- **Calculus, linear algebra, probability** → [Phase 1](personalized-ml-dl-ai/phase-1-math-foundations.md)
- **ML foundations** (cost functions, gradient descent) → [Phase 2](personalized-ml-dl-ai/phase-2-classical-ml.md). Helpful, but the course page says it can be taken without this.

Extra background recommended by the CS224N page: the first 5 chapters of
[A Course in Machine Learning](https://web.archive.org/web/20250114002202/http://ciml.info/dl/v0_99/ciml-v0_99-all.pdf) (Hal Daumé III).

## Step 1: CS224N, NLP with Deep Learning (core)

- **Links:** [course site](https://web.stanford.edu/class/cs224n/) · [Spring 2024 lectures](https://www.youtube.com/playlist?list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D)
- **Focus on:** word vectors, attention, transformers, pre-training, post-training.
- **Overlap:** pairs with the transformer section of [Phase 3](personalized-ml-dl-ai/phase-3-deep-learning.md).
- **Move on when:** you can explain self-attention and the difference between pre-training and post-training.

## Step 2: CS224U, Natural Language Understanding (optional)

- **Links:** [course site (Spring 2023)](https://web.stanford.edu/class/cs224u/) · [lectures](https://youtube.com/playlist?list=PLoROMvodv4rPt5D0zs3YhbWSZA8Q_DyiJ)
- **Focus on:** contextual word representations, information retrieval, in-context learning, behavioral evaluation, NLP metrics.
- **Overlap:** the RAG and evaluation topics in [Phase 4](personalized-ml-dl-ai/phase-4-applied-ai-eng.md).
- **Move on when:** you can explain how a neural retriever works and design a test that exposes a model's weakness.

## Step 3: CS 329Z, Engineering AI Agents (main course)

- **Links:** [home, schedule and readings](https://cs329z.stanford.edu/) · [logistics and homework](https://cs329z.stanford.edu/logistics.html) · [project](https://cs329z.stanford.edu/project.html) · [framework demo code](https://github.com/cs329z/lecture5-frameworks)

| Week | Lecture | Overlaps with |
|---|---|---|
| 1 | [What are agentic systems?](https://youtu.be/DGI4vucR71w) | Phase 5 |
| 2 | [LLMs for builders](https://youtu.be/Vr1NzH8bT44) | Phases 3–4 |
| 2 | [Retrieval-augmented generation](https://youtu.be/psLc-46GqY0) | Phase 4 |
| 3 | [Tool use and function calling](https://youtu.be/s0S38lz6O7M) | Phase 4 |
| 3 | [Frameworks and orchestration](https://youtu.be/q0Q-Hy8TTps) | Phase 5 |
| 4 | [Agent design patterns and scaffolds](https://youtu.be/JC_pLC5EX_w) | Phase 5 |
| 4 | [Agent memory architectures](https://youtu.be/qh5tP6PBZ6U) | Phase 5 |
| 5 | [Multi-agent systems](https://youtu.be/TlX_ft_PQIM) | New in this track |
| 5 | [Optimization](https://youtu.be/e_m99aR7_3Q) (prompts vs. weights) | New in this track |
| 6 | [Guest: Terminal-Bench](https://youtu.be/7GW-9ug2nvw) | New in this track |
| 6 | [What data do agents need?](https://youtu.be/HbgZFwWj4vY) | New in this track |
| 7 | [Data selection and quality](https://youtu.be/y2cwbmOy12U) | New in this track |
| 7 | [Evaluation fundamentals and benchmark design](https://youtu.be/_iVIugwpiUI) | Phases 4–5 |
| 8 | [Fireside chat with Andrew Ng](https://youtu.be/aDHf1r6ZZRA) | – |
| 8 | [LLM-as-judge and evaluation infrastructure](https://youtu.be/J61-q-mk9y0) | Phase 5 |
| 9 | [Guest: SWE-bench](https://youtu.be/heiGKFgvJvk) | New in this track |
| 9 | [Agent safety and guardrails](https://youtu.be/svGRZtwuUs4) | Phase 5 |
| 11 | [Coding and software agents](https://youtu.be/kx6314HoVPI) | New in this track |
| 11 | [Proactive agents](https://youtu.be/qGPH0rxoBwE) | New in this track |

**Build along with it** (modelled on the course homework):

1. **Agent harness from scratch:** no agent frameworks. Start with retrieval, then add tools, a terminal, memory and a human in the loop.
2. **Agent evaluation suite:** code-based graders, at least one LLM-as-judge eval, benchmark tasks and error analysis.

**Move on when:** both builds work, and you can explain their design trade-offs and failure modes.

## Step 4: CS224V, Agentic AI (optional)

- **Links:** [course site, schedule and readings (Fall 2026)](https://web.stanford.edu/class/cs224v/)
- **Focus on:** reducing hallucination with RAG and formal task descriptions, hybrid knowledge reasoning, knowledge curation, long-horizon agents.
- **Overlap:** goes deeper than [Phase 5](agent-engineering-roadmap.md) on research topics.
- **Access:** the site says recordings are on Canvas, so plan to self-study from the readings and posted slides.
- **Done when:** you've built one agent project in a domain you care about.

## Step 5: CS336, Language Modeling from Scratch (optional)

- **Links:** [course site (Spring 2026)](https://cs336.stanford.edu/) · [2025 lectures](https://www.youtube.com/playlist?list=PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_)
- **Focus on:** tokenizer, transformer and optimizer from scratch, GPU systems, scaling laws, data, alignment and reasoning RL.
- **Overlap:** goes much deeper than Phases 3–4 on model internals.
- **Why last:** it is very implementation-heavy, expects strong PyTorch, and some assignments need paid GPU time. You don't need it to build agents.
- **Done when:** you've trained a small language model with your own code (Assignment 1). Later assignments are a bonus.
