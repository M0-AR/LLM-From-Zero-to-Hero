# Learning Roadmap

The complete path from absolute beginner to LLM practitioner.

## How to Use This Roadmap

- Each **part** builds on the previous — do them in order
- Each **module** has a notebook with code + a resource page with curated links
- **Exercises** are mandatory — they reveal whether you understood
- **Quizzes** test conceptual understanding before moving on
- Estimated time: 8-12 weeks (casual pace) or 4-6 weeks (intensive)

---

## Part 00: Foundations (Week 1)

**Goal**: Write Python, understand basic math, handle data.

| Module | Topics | Notebook | Time |
|--------|--------|----------|------|
| 00.1 | Python basics: variables, loops, functions, lists, dicts | `python_for_ml.ipynb` | 2 days |
| 00.2 | NumPy: arrays, broadcasting, matrix operations | `python_for_ml.ipynb` | 1 day |
| 00.3 | Math essentials: linear algebra, calculus, probability | `math_essentials.ipynb` | 2 days |
| 00.4 | Pandas & data wrangling basics | `python_for_ml.ipynb` | 1 day |

**Checkpoint**: Complete exercises in `00-foundations/exercises/`

---

## Part 01: LLM Basics & Architecture (Weeks 2-3)

**Goal**: Understand how LLMs work internally — tokenization, attention,
transformers — by building simplified versions from scratch.

| Module | Topics | Notebook | Time |
|--------|--------|----------|------|
| 01.1 | Tokenization: BPE, WordPiece, sentencepiece | `tokenization.ipynb` | 2 days |
| 01.2 | Embeddings: word2vec, positional encodings | `embeddings.ipynb` | 1 day |
| 01.3 | Attention mechanism: scaled dot-product, multi-head | `attention.ipynb` | 2 days |
| 01.4 | Transformer from scratch: encoder, decoder, full model | `transformer.ipynb` | 3 days |
| 01.5 | Decoding strategies: greedy, beam search, top-k, top-p | `decoding.ipynb` | 1 day |
| 01.6 | Architecture zoo: GPT, BERT, T5, LLaMA differences | `architectures.ipynb` | 1 day |

**Checkpoint**: Pass quiz in `01-llm-basics/quizzes/`

---

## Part 02: Building & Training LLMs (Weeks 4-6)

**Goal**: Fine-tune, evaluate, and optimize LLMs for specific tasks.

| Module | Topics | Notebook | Time |
|--------|--------|----------|------|
| 02.1 | Dataset preparation: instruction datasets, quality filtering | `dataset_prep.ipynb` | 2 days |
| 02.2 | Full fine-tuning vs PEFT: LoRA, QLoRA, adapters | `finetuning.ipynb` | 3 days |
| 02.3 | Evaluation: metrics, benchmarks (MMLU, HELM), LLM-as-judge | `evaluation.ipynb` | 2 days |
| 02.4 | RLHF & alignment: reward modeling, PPO, DPO | `alignment.ipynb` | 3 days |
| 02.5 | Quantization: GPTQ, AWQ, GGUF, bitsandbytes | `quantization.ipynb` | 2 days |
| 02.6 | Staying current: how to follow LLM research | `extras/staying_updated.md` | 1 day |

**Checkpoint**: Fine-tune a small model (e.g., GPT-2) on a custom dataset

---

## Part 03: Production Applications (Weeks 7-9)

**Goal**: Build production-grade LLM applications.

| Module | Topics | Notebook | Time |
|--------|--------|----------|------|
| 03.1 | Prompt engineering: chain-of-thought, few-shot, structured outputs | `prompt_engineering.ipynb` | 2 days |
| 03.2 | Vector databases: embeddings, indexing, similarity search | `vector_databases.ipynb` | 2 days |
| 03.3 | RAG pipeline: retrieval, fusion, generation with context | `rag_pipeline.ipynb` | 3 days |
| 03.4 | LLM agents: tool use, ReAct pattern, multi-agent systems | `agents.ipynb` | 3 days |
| 03.5 | Inference optimization: KV cache, continuous batching, speculative decoding | `inference_optimization.ipynb` | 2 days |
| 03.6 | Deployment: FastAPI, Docker, serverless, edge | `deployment/` | 2 days |
| 03.7 | Security: prompt injection, red teaming, OWASP Top 10 | `extras/security.md` | 1 day |
| 03.8 | MCP: Model Context Protocol for tool integration | `extras/mcp_guide.md` | 1 day |

**Checkpoint**: Deploy a RAG chatbot with FastAPI + Docker

---

## Part 04: Portfolio Projects (Weeks 10-12)

**Goal**: Build 4 production-ready projects for your GitHub portfolio.

| Project | Description | Key Techniques |
|---------|-------------|----------------|
| Custom Chatbot | Domain-specific chatbot with memory | RAG, prompt engineering, streaming |
| RAG Search Engine | Semantic search over your documents | Embeddings, vector DB, re-ranking |
| LLM Agent | Autonomous agent with tool use | ReAct, function calling, multi-agent |
| Fine-tune Your Own | Custom model for a specific task | LoRA, evaluation, quantization |

Each project has:
- A spec in the project directory
- Milestone checkpoints with tests
- Deployment guide (Docker + cloud)
- Stretch goals for going further

---

## Weekly Schedule (Recommended)

| Week | Part | Focus |
|------|------|-------|
| 1 | 00 | Foundations |
| 2 | 01 | Tokenization, embeddings, attention |
| 3 | 01 | Transformers, decoding, architectures |
| 4 | 02 | Datasets, fine-tuning |
| 5 | 02 | Evaluation, alignment |
| 6 | 02 | Quantization |
| 7 | 03 | Prompt engineering, vector DB |
| 8 | 03 | RAG, agents |
| 9 | 03 | Deployment, security, MCP |
| 10 | 04 | Project 1 (Chatbot) |
| 11 | 04 | Project 2 (RAG) + Project 3 (Agent) |
| 12 | 04 | Project 4 (Fine-tune) + polish |
