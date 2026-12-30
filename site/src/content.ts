// Hand-written copy. Update it when the roadmaps change.
import type { CoreResource, Phase, Route, SideTrack } from "./types"

export const REPO = "https://github.com/Pratham82/road-to-ai-engineer"
export const ROADMAPS = REPO + "/blob/master/roadmaps/"

export const phases: Phase[] = [
  {
    name: "Python for AI",
    weeks: "1–2",
    optional: false,
    notes: ROADMAPS + "personalized-ml-dl-ai/phase-0-python-for-ai.md",
    summary:
      "A quick refresh so Python and the data stack never slow you down later. Skip whatever already feels familiar.",
    learn: [
      "Type hints, generators, decorators, dataclasses",
      "Virtual environments and packaging (Poetry or Rye)",
      "asyncio, APIs, JSON and tool-calling patterns",
      "NumPy, Pandas, Matplotlib",
      "Jupyter notebooks",
    ],
    use: [
      {
        title: "Python for Everybody",
        note: "Course. Skim the advanced sections only.",
      },
      {
        title: "Python Tricks",
        note: "Book, for reference",
      },
      {
        title: "Effective Python",
        note: "Book, for reference",
      },
    ],
    done: [
      "Work in a notebook without looking up basic syntax",
      "Explain which loop a vectorized operation replaces, and why it is faster",
      "Set up an environment and packages without thinking about it",
    ],
  },
  {
    name: "Math foundations",
    weeks: "5–7",
    optional: false,
    topic: "math",
    notes: ROADMAPS + "personalized-ml-dl-ai/phase-1-math-foundations.md",
    summary:
      "Enough intuition to see why an algorithm works. Learn it visually first, then formally, in this order.",
    learn: [
      "Statistics and probability: distributions, variance, Bayes",
      "Linear algebra: vectors, matrices, eigenvectors",
      "Calculus: derivatives, gradients, the chain rule",
      "ML math: loss functions, gradient descent, bias-variance",
    ],
    use: [
      {
        title: "3Blue1Brown: Essence of Linear Algebra",
        note: "Watch first, then Essence of Calculus",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
      },
      {
        title: "Khan Academy: Statistics & Probability",
        note: "Free, about 50 hours",
        url: "https://www.khanacademy.org/math/statistics-probability",
      },
      {
        title: "Mathematics for ML Specialization",
        note: "Imperial College London, Coursera",
        url: "https://www.coursera.org/specializations/mathematics-machine-learning",
      },
      {
        title: "Mathematics for Machine Learning",
        note: "Book, free PDF",
        url: "https://mml-book.com",
      },
    ],
    build: "A full exploratory analysis of a real dataset in Pandas.",
    done: [
      "Explain gradient descent with an actual derivative",
      "Multiply two small matrices by hand and say what it means",
      "Explain the bias-variance trade-off in your own words",
    ],
  },
  {
    name: "Classical ML",
    weeks: "8–10",
    optional: false,
    topic: "ml",
    notes: ROADMAPS + "personalized-ml-dl-ai/phase-2-classical-ml.md",
    summary:
      "Pick an algorithm for a dataset, train it, and work out why it underperforms. The diagnosis matters most.",
    learn: [
      "Linear, polynomial and logistic regression",
      "Decision trees, random forests, XGBoost",
      "K-means and PCA",
      "Regularization and cross-validation",
      "Precision, recall, F1, ROC-AUC, and when each matters",
    ],
    use: [
      {
        title: "Machine Learning Specialization",
        note: "Andrew Ng, Coursera",
        url: "https://www.coursera.org/specializations/machine-learning-introduction",
      },
      {
        title: "StatQuest",
        note: "For algorithms that feel rushed elsewhere",
        url: "https://www.youtube.com/@statquest",
      },
      {
        title: "Hands-On Machine Learning",
        note: "Book by Aurélien Géron. Work through it alongside Ng.",
      },
      {
        title: "An Introduction to Statistical Learning",
        note: "Book, free PDF",
        url: "https://www.statlearning.com/",
      },
    ],
    build:
      "Two or three Kaggle datasets, full pipeline each: Titanic, House Prices, then one with class imbalance.",
    done: [
      "Read a confusion matrix and say what is wrong with the model",
      "Explain an overfit and choose a fix",
      "Justify your algorithm for a given dataset",
    ],
  },
  {
    name: "Deep learning",
    weeks: "12–16",
    optional: false,
    topic: "dl",
    notes: ROADMAPS + "personalized-ml-dl-ai/phase-3-deep-learning.md",
    summary:
      "The most important phase. Understand how networks learn, then spend your extra time on transformers.",
    learn: [
      "Backpropagation, activations, losses, optimizers",
      "PyTorch: tensors, autograd, training loops",
      "CNNs and transfer learning, kept brief",
      "Transformers: self-attention, positional encoding, and why decoder-only won",
    ],
    use: [
      {
        title: "Practical Deep Learning for Coders",
        note: "fast.ai, free. The main course.",
        url: "https://course.fast.ai/",
      },
      {
        title: "Neural Networks: Zero to Hero",
        note: "Andrej Karpathy. Don’t skip it.",
        url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
      },
      {
        title: "The Illustrated Transformer",
        note: "Read before Karpathy’s GPT video",
        url: "https://jalammar.github.io/illustrated-transformer/",
      },
      {
        title: "Dive into Deep Learning",
        note: "Book, free and interactive",
        url: "https://d2l.ai",
      },
    ],
    build:
      "Backprop from scratch in NumPy, the same model in PyTorch, then Karpathy’s GPT with your own extension.",
    done: [
      "Derive backprop for a two-layer network by hand",
      "Explain geometrically what self-attention computes",
      "Debug a training loop that hits NaN or won’t converge",
    ],
  },
  {
    name: "Applied AI and LLMs",
    weeks: "6–8",
    optional: false,
    topic: "llm",
    notes: ROADMAPS + "personalized-ml-dl-ai/phase-4-applied-ai-eng.md",
    summary:
      "Where the theory turns into something you can ship, and where your existing engineering skills come back in.",
    learn: [
      "Tokenization, embeddings, context windows",
      "Sampling and KV caching",
      "Fine-tuning with LoRA and QLoRA, and when it beats prompting",
      "RAG: chunking, embedding, retrieval quality",
      "Evaluation against a labeled set",
      "Tool calling and basic agent loops",
    ],
    use: [
      {
        title: "Hugging Face LLM Course",
        note: "Free and hands-on",
        url: "https://huggingface.co/learn/llm-course",
      },
      {
        title: "DeepLearning.AI short courses",
        note: "LangChain, advanced RAG, fine-tuning",
        url: "https://www.deeplearning.ai",
      },
      {
        title: "NLP with Transformers",
        note: "Book by Tunstall, von Werra and Wolf",
      },
      {
        title: "Designing Machine Learning Systems",
        note: "Book by Chip Huyen",
      },
    ],
    build:
      "The capstone: a RAG app on your own FastAPI backend, deployed on AWS, with a real evaluation set.",
    done: [
      "Find out why RAG returns irrelevant chunks, and fix it",
      "Choose between fine-tuning, prompting and RAG for a problem",
      "Walk an interviewer through your live capstone",
    ],
  },
  {
    name: "Agents in production",
    weeks: "10–15",
    optional: true,
    topic: "agents",
    notes: ROADMAPS + "agent-engineering-roadmap.md",
    summary:
      "An optional specialization for agent roles. Reliability and evaluation matter more here than multi-agent demos.",
    learn: [
      "LangGraph, CrewAI and AutoGen concepts",
      "Eval harnesses, replay, prompt regression tests",
      "Observability, fallbacks, prompt-injection defense",
      "Docker, queues, Redis, caching",
    ],
    use: [
      {
        title: "LangGraph docs",
        note: "Workflows and orchestration",
        url: "https://langchain-ai.github.io/langgraph/",
      },
      {
        title: "LangSmith docs",
        note: "Tracing and evals",
        url: "https://docs.smith.langchain.com/",
      },
      {
        title: "AI Agents From Scratch",
        note: "Reference repo",
        url: "https://github.com/pguso/ai-agents-from-scratch",
      },
      {
        title: "Learn Harness Engineering",
        note: "Why capable agents still fail",
        url: "https://walkinglabs.github.io/learn-harness-engineering/en/",
      },
    ],
    build:
      "In order: tool-using assistant, RAG chatbot, research analyst agent, evaluation harness, production-ready agent.",
    done: [
      "Publish a project and a write-up for every phase from 1 on",
      "Walk through an agent’s architecture, failure modes and evals",
    ],
  },
]

/** Lengths are in months. */
export const routes: Route[] = [
  {
    name: "The main route",
    length: "7.5–10 months",
    from: 7.5,
    to: 10,
    summary: "Phases 0 to 4 above, at 8 to 10 hours a week. Phase 5 adds 10 to 15 weeks.",
    url: ROADMAPS + "personalized-ml-dl-ai/README.md",
    main: true,
  },
  {
    name: "Fast track",
    length: "4 months",
    from: 4,
    to: 4,
    summary:
      "For senior engineers: foundations, LLM orchestration, RAG and agents, then deployment.",
    url: ROADMAPS + "ai-engineer-roadmap.md",
    main: false,
  },
  {
    name: "Agent engineering",
    length: "About 42 weeks",
    from: 9.7,
    to: 9.7,
    summary:
      "Starts from never having built an agent, at about 5 hours a week. One public project per phase.",
    url: ROADMAPS + "agent-engineering-roadmap.md",
    main: false,
  },
  {
    name: "Full curriculum",
    length: "18–24 months",
    from: 18,
    to: 24,
    summary:
      "Structured like a degree. Adds computer vision, NLP, MLOps, infrastructure and papers.",
    url: ROADMAPS + "full-curriculum-18-24mo.md",
    main: false,
  },
]

export const sideTracks: SideTrack[] = [
  {
    name: "Stanford AI Agents",
    summary: "Joins after phase 2 and leads to CS 329Z, the main course.",
    url: ROADMAPS + "stanford-agents-track.md",
    steps: [
      {
        title: "CS224N: NLP with Deep Learning",
        tag: "Core",
        pick: true,
      },
      {
        title: "CS224U: Natural Language Understanding",
        tag: "Optional",
        pick: false,
      },
      {
        title: "CS 329Z: Engineering AI Agents",
        tag: "Core",
        pick: true,
      },
      {
        title: "CS224V: Agentic AI",
        tag: "Optional",
        pick: false,
      },
      {
        title: "CS336: Language Modeling from Scratch",
        tag: "Optional",
        pick: false,
      },
    ],
  },
  {
    name: "Harvard CS50 AI",
    summary: "Joins after phase 0. Covers classical AI that the main phases skip.",
    url: ROADMAPS + "cs50-ai-track.md",
    steps: [
      {
        title: "Week 0: Search",
        tag: "Take it",
        pick: true,
      },
      {
        title: "Week 1: Knowledge",
        tag: "Optional",
        pick: false,
      },
      {
        title: "Week 2: Uncertainty",
        tag: "Take it",
        pick: true,
      },
      {
        title: "Week 3: Optimization",
        tag: "Optional",
        pick: false,
      },
      {
        title: "Weeks 4–6: Learning, Neural Networks, Language",
        tag: "Skim",
        pick: false,
      },
    ],
  },
  {
    name: "Maths for ML",
    summary: "A closer look at phase 1, in the order to use the resources.",
    url: ROADMAPS + "maths-for-ml.md",
    steps: [
      {
        title: "3Blue1Brown",
        tag: "Intuition",
        pick: false,
      },
      {
        title: "Mathematics for ML Specialization",
        tag: "Structure",
        pick: false,
      },
      {
        title: "Khan Academy",
        tag: "Statistics",
        pick: false,
      },
      {
        title: "An Introduction to Statistical Learning",
        tag: "ML link",
        pick: false,
      },
      {
        title: "Mathematics for Machine Learning",
        tag: "Final read",
        pick: false,
      },
    ],
  },
]

export const coreSix: CoreResource[] = [
  {
    title: "Mathematics for Machine Learning",
    area: "Mathematics",
    color: "#1f6a8c",
    url: "https://mml-book.com",
  },
  {
    title: "Hands-On Machine Learning",
    area: "Machine learning, by Géron",
    color: "#8c3b2a",
  },
  {
    title: "Dive into Deep Learning",
    area: "Deep learning",
    color: "#2d3f77",
    url: "https://d2l.ai",
  },
  {
    title: "Build a Large Language Model (From Scratch)",
    area: "LLMs, by Raschka",
    color: "#6b2f5c",
  },
  {
    title: "Designing Machine Learning Systems",
    area: "MLOps, by Huyen",
    color: "#4b5157",
  },
  {
    title: "Attention Is All You Need",
    area: "Transformers, paper",
    color: "#7a5a00",
  },
]
