# LLM From Zero to Hero

**The hands-on curriculum for mastering Large Language Models — from absolute beginner to production-ready practitioner.**

[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-blue)](https://www.python.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Notebook CI](https://github.com/M0-AR/LLM-From-Zero-to-Hero/actions/workflows/test-notebooks.yml/badge.svg)](https://github.com/M0-AR/LLM-From-Zero-to-Hero/actions/workflows/test-notebooks.yml)

---

## Table of Contents

- [What This Is](#what-this-is)
- [What This Is NOT](#what-this-is-not)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [How This Beats the Old Approach](#how-this-beats-the-old-approach)
- [Learning Path Overview](#learning-path-overview)
- [Part 00: Foundations](#part-00-foundations)
  - [00.1 Python for Machine Learning](#001-python-for-machine-learning)
  - [00.2 Math Essentials for LLMs](#002-math-essentials-for-llms)
  - [00.3 Foundations Exercises](#003-foundations-exercises)
- [Part 01: LLM Basics & Architecture](#part-01-llm-basics--architecture)
  - [01.1 Tokenization](#011-tokenization)
  - [01.2 Embeddings](#012-embeddings)
  - [01.3 Attention Mechanism](#013-attention-mechanism)
  - [01.4 Transformer from Scratch](#014-transformer-from-scratch)
  - [01.5 Decoding Strategies](#015-decoding-strategies)
  - [01.6 LLM Architectures](#016-llm-architectures)
- [Part 02: Building & Training LLMs](#part-02-building--training-llms)
  - [02.1 Dataset Preparation](#021-dataset-preparation)
  - [02.2 Fine-Tuning LLMs](#022-fine-tuning-llms)
  - [02.3 Evaluating LLMs](#023-evaluating-llms)
  - [02.4 Alignment: RLHF & DPO](#024-alignment-rlhf--dpo)
  - [02.5 Quantization](#025-quantization)
  - [02.6 LLM Evaluation & LLMOps](#026-llm-evaluation--llmops)
- [Part 03: Production Applications](#part-03-production-applications)
  - [03.1 Prompt Engineering](#031-prompt-engineering)
  - [03.2 Vector Databases](#032-vector-databases)
  - [03.3 RAG Pipeline](#033-rag-pipeline)
  - [03.4 LLM Agents](#034-llm-agents)
  - [03.5 Inference Optimization](#035-inference-optimization)
- [Part 04: Portfolio Projects](#part-04-portfolio-projects)
- [Project Structure](#project-structure)
- [Weekly Schedule](#weekly-schedule)
- [License & Contributing](#license--contributing)

---

## What This Is

This repository is a **structured, hands-on curriculum** for learning Large Language Models (LLMs) from scratch. Unlike a link directory, this repo contains:

- **Original Python notebooks** that teach every concept with working code
- **Exercises and quizzes** at every level to reinforce learning
- **Portfolio projects** with milestone checkpoints you can ship
- **Prerequisite foundations** for absolute beginners (Python, math)

Each module builds on the previous. Start at `00-foundations` and progress sequentially.

## What This Is NOT

- Not a list of links to other people's content (we have curated resources as *supplement*, not *substance*)
- Not a book advertisement
- Not shallow overviews — every concept has a corresponding notebook with code you can run

## Prerequisites

Zero. If you can install Python, you can start here. Part 00 teaches everything you need: Python basics, data handling, and essential math.

## Quick Start

```bash
# Clone the repo
git clone https://github.com/M0-AR/LLM-From-Zero-to-Hero
cd LLM-From-Zero-to-Hero

# Create and activate environment
python3 -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Install dependencies
pip install -r requirements.txt

# Launch Jupyter
jupyter notebook
```

> Some notebooks (fine-tuning, evaluation) benefit from a GPU. You can run them in Google Colab or on a machine with CUDA. The notebooks detect GPU availability automatically.

---

## How This Beats the Old Approach

| Dimension | Old repos (link directories) | This repo |
|-----------|------------------------------|-----------|
| Content | 100+ external links | Original code + notebooks |
| Learn by doing | Maybe 1-2 linked Colabs | Built-in exercises per module |
| Progression | Flat list of links | Sequential, builds on prior |
| Portfolio | 2 links to blog posts | 4 project templates with TODOs |
| Code | None | Run locally, modify, experiment |
| License | None (unusable) | MIT (free to use, share, fork) |
| Prerequisites | Assumed Python knowledge | Part 00 teaches from scratch |
| Self-promotion | 10+ links to author's products | Zero self-promotion |

---

## Learning Path Overview

| Part | Description | Level | Time |
|------|-------------|-------|------|
| [00-foundations](00-foundations/) | Python, math, data basics | Absolute beginner | Week 1 |
| [01-llm-basics](01-llm-basics/) | Tokenization, attention, transformers | Beginner | Weeks 2-3 |
| [02-training](02-training/) | Fine-tuning, evaluation, quantization | Intermediate | Weeks 4-6 |
| [03-production](03-production/) | RAG, agents, deployment, MCP | Advanced | Weeks 7-9 |
| [04-portfolio](04-portfolio/) | Capstone projects with milestones | All levels | Weeks 10-12 |

---

## Part 00: Foundations

**Goal**: Write Python, understand essential math, and handle data — no prior experience required.

This part is designed for absolute beginners. If you already know Python and basic linear algebra, you can skim or skip it. But if you're new to programming or machine learning, this part will give you everything you need to succeed in the rest of the curriculum.

**Estimated time**: 1 week (casual) or 3-4 days (intensive).

---

### 00.1 Python for Machine Learning

**Notebook**: `00-foundations/python_for_ml.ipynb`

Teaches exactly the Python you need to understand and build LLMs, assuming no prior Python experience. Covers:

- **Python basics**: variables, data types, conditionals, loops, functions, list comprehensions
- **Data structures**: lists, dicts, sets, tuples — when and why to use each
- **NumPy**: arrays, broadcasting, matrix operations — the numerical foundation of every ML library
- **Pandas**: DataFrames, loading data, filtering, grouping — essential for dataset preparation
- **Visualization**: basic plotting with matplotlib to understand data distributions

Every concept is taught with LLM-relevant examples. You'll manipulate token sequences, build mini-embeddings, and think in vectors from day one.

**Estimated time**: ~4 hours.

---

### 00.2 Math Essentials for LLMs

**Notebook**: `00-foundations/math_essentials.ipynb`

Covers the specific math needed to understand transformers and LLMs — no more, no less. Teaches each concept with code, not just formulas:

- **Vectors and dot products**: the fundamental operation behind attention scores — you'll compute attention weights by hand in NumPy
- **Matrices and matrix multiplication**: how transformer layers transform representations — you'll implement a linear layer from scratch
- **Probability basics**: softmax, probability distributions, cross-entropy loss — the math LLMs use to decide which token to generate
- **Calculus intuition**: gradients and why they matter for training — visual explanations without the epsilon-delta proofs

**Prerequisite**: `python_for_ml.ipynb`

**Estimated time**: ~3 hours.

---

### 00.3 Foundations Exercises

**Notebook**: `00-foundations/exercises/exercises.ipynb`

A set of exercises to test your understanding of the foundations material before moving on:

- **Word frequency counter**: tokenize text and count frequencies
- **Matrix operations**: transpose, row-wise softmax, sum of elements
- **Vector arithmetic**: combining embeddings with arithmetic operations

Solutions are provided in `00-foundations/exercises/solutions/`. Attempt each exercise before looking at the solution.

---

## Part 01: LLM Basics & Architecture

**Goal**: Understand how LLMs work internally — tokenization, attention, transformers — by building simplified versions from scratch.

This is the core theory section. By the end of this part, you'll understand exactly what happens when you type a prompt into ChatGPT: text gets tokenized, converted to embeddings, processed through transformer layers with self-attention, and decoded into a response one token at a time.

**Estimated time**: 2 weeks (casual) or 1 week (intensive).

---

### 01.1 Tokenization

**Notebook**: `01-llm-basics/tokenization.ipynb`

LLMs don't see words or characters — they see **tokens**. Tokenization is the first step in any LLM pipeline, converting raw text into integer IDs the model can process.

This notebook teaches:
- Why tokenization matters: vocabulary size, unknown words, and the tradeoffs
- **Byte-Pair Encoding (BPE)**: the algorithm behind GPT, LLaMA, and most modern LLMs — you'll build it from scratch
- How GPT-2/GPT-4 tokenizers work under the hood
- Visualizing how different text gets tokenized and why it matters for model behavior

You'll implement a BPE tokenizer yourself, then compare it with HuggingFace's GPT-2 tokenizer to see how your version stacks up against production.

**Estimated time**: ~2 hours.

---

### 01.2 Embeddings

**Notebook**: `01-llm-basics/embeddings.ipynb`

Once text is tokenized, each token needs to be converted into a dense vector representation — an **embedding** — that captures its meaning. This notebook covers 2025/2026 best practices for embeddings:

- **Token embeddings**: mapping tokens to vectors (trainable lookup tables)
- **Positional embeddings**: how the model knows word order (sinusoidal vs learned)
- **Contextual embeddings**: how BERT produces different embeddings for the same word in different contexts
- **Cosine similarity**: measuring semantic similarity between embeddings
- **PCA visualization**: reducing high-dimensional embeddings to 2D for visualization

You'll use `bert-base-uncased` to generate embeddings for real sentences and visualize the embedding space.

---

### 01.3 Attention Mechanism

**Notebook**: `01-llm-basics/attention.ipynb`

The **attention mechanism** is the single idea that replaced RNNs and enabled modern LLMs. It lets each token "look at" every other token in the sequence, regardless of distance.

This notebook teaches:
- **Scaled dot-product attention**: the core operation — you'll build it from scratch
- **Multi-head attention**: why multiple attention heads are better than one
- **Causal (masked) attention**: how decoder-only models prevent looking at future tokens
- **Visualizing attention patterns**: understanding what models actually pay attention to

You'll build attention from scratch in NumPy/PyTorch, then use a real model to visualize attention patterns.

**Estimated time**: ~3 hours.

---

### 01.4 Transformer from Scratch

**Notebook**: `01-llm-basics/transformer.ipynb`

The **Transformer** (Vaswani et al. 2017) is the foundation of GPT, BERT, T5, LLaMA, and every modern LLM. In this notebook, you'll build a simplified transformer encoder-decoder in pure NumPy.

- **Positional encoding**: adding position information to token embeddings
- **Transformer blocks**: multi-head attention + feed-forward network + residual connections + layer norm
- **Encoder stack**: processing input sequences bidirectionally
- **Decoder stack**: generating output sequences causally
- **Mini language model**: combining everything into a tiny transformer that can generate text

By the end, you'll have a working (if simple) transformer that can generate text, and you'll understand every line of code in it.

**Estimated time**: ~4 hours.

---

### 01.5 Decoding Strategies

**Notebook**: `01-llm-basics/decoding.ipynb`

Once a transformer is trained, how does it choose which token to output next? This notebook covers decoding strategies from greedy to advanced sampling:

- **Greedy decoding**: always pick the most probable next token (fast but repetitive)
- **Beam search**: keep multiple candidates and choose the best overall sequence
- **Top-k sampling**: sample only from the k most probable tokens (adds diversity)
- **Top-p (nucleus) sampling**: sample from the smallest set of tokens whose cumulative probability exceeds p
- **Temperature scaling**: controlling the "sharpness" of the probability distribution
- **Combining strategies**: how production systems mix techniques for best results

You'll experiment with GPT-2 via HuggingFace pipelines and see how each strategy affects output quality.

---

### 01.6 LLM Architectures

**Notebook**: `01-llm-basics/architectures.ipynb`

Not all LLMs are the same. This notebook compares the three major architecture families and modern variants:

- **Encoder-only (BERT-style)**: bidirectional attention, great for understanding tasks
- **Decoder-only (GPT-style)**: causal attention, great for generation — the dominant architecture in 2025/2026
- **Encoder-decoder (T5-style)**: cross-attention between encoder and decoder, great for translation
- **Modern architectures**: LLaMA (RMS norm, SwiGLU, RoPE), Mistral (sliding window attention, grouped query attention), Mamba (state space models as an alternative to attention)

You'll use HuggingFace pipelines to compare each architecture on the same tasks and understand when to use each.

---

## Part 02: Building & Training LLMs

**Goal**: Fine-tune, evaluate, align, and optimize LLMs for specific tasks.

This part bridges theory and practice. You'll learn to prepare data, fine-tune models efficiently (LoRA, QLoRA), evaluate them properly, align them with human preferences, compress them with quantization, and monitor them in production.

**Estimated time**: 3 weeks (casual) or 2 weeks (intensive).

---

### 02.1 Dataset Preparation

**Notebook**: `02-training/dataset_prep.ipynb`

Data quality is the single most important factor in LLM performance. This notebook teaches how to prepare, filter, and format training data for fine-tuning:

- **Instruction data formats**: ChatML, ShareGPT, Alpaca format — how to structure conversations
- **Data quality filtering**: deduplication, perplexity filtering, heuristic cleaning
- **Creating instruction datasets**: generating high-quality instruction-output pairs
- **Working with HuggingFace datasets**: loading, filtering, splitting, and streaming datasets at scale

You'll prepare a real instruction dataset suitable for fine-tuning a model in the next module.

---

### 02.2 Fine-Tuning LLMs

**Notebook**: `02-training/finetuning.ipynb`

Fine-tuning adapts a pre-trained LLM to a specific task or domain without training from scratch (which costs millions). This notebook covers the full fine-tuning pipeline:

- **Full fine-tuning**: updating all parameters (compute-intensive, best quality)
- **LoRA (Low-Rank Adaptation)**: training small adapter matrices instead of the full model — the standard approach in 2025/2026
- **QLoRA**: LoRA + 4-bit quantization — fine-tune a 70B model on a single GPU
- **Building a training pipeline**: tokenization, data collation, training loop, gradient accumulation, mixed precision
- **Saving and loading adapters**: PEFT-compatible checkpointing

**GPU recommended** (Colab free tier works for small models). You'll fine-tune a model on your custom instruction dataset.

**Estimated time**: ~4 hours on GPU.

---

### 02.3 Evaluating LLMs

**Notebook**: `02-training/evaluation.ipynb`

How do you know if your model is actually good? This notebook covers evaluation at every level:

- **Perplexity**: the intrinsic metric — measures how "surprised" the model is by test data
- **Standard benchmarks**: MMLU (knowledge), HellaSwag (commonsense reasoning), HumanEval (code)
- **LLM-as-judge**: using a stronger LLM to evaluate a weaker one
- **RAG evaluation**: RAGAS metrics (faithfulness, answer relevance, context precision)
- **Building evaluation pipelines**: automated, repeatable evaluation workflows

You'll build a complete evaluation pipeline and benchmark a fine-tuned model.

**Estimated time**: ~3 hours.

---

### 02.4 Alignment: RLHF & DPO

**Notebook**: `02-training/alignment.ipynb`

Making LLMs behave according to human values and preferences is one of the most important challenges in modern AI. This notebook covers 2025/2026 state-of-the-art alignment techniques:

- **Why alignment matters**: the helpful, honest, harmless (HHH) framework
- **RLHF (Reinforcement Learning from Human Feedback)**: the original ChatGPT approach — reward modeling + PPO
- **DPO (Direct Preference Optimization)**: the modern approach — directly optimize preferences without a separate reward model
- **Reward modeling**: training a model to predict human preferences
- **Practical implementation with TRL**: using HuggingFace's Transformer Reinforcement Learning library

You'll implement DPO on a small model and see how preference data changes model behavior.

---

### 02.5 Quantization

**Notebook**: `02-training/quantization.ipynb`

Quantization reduces model size and speeds up inference by representing weights in lower precision (8-bit or 4-bit instead of 32-bit). This notebook covers all major quantization techniques:

- **Why quantization matters**: memory math — how a 70B model goes from 140GB to 35GB
- **Post-Training Quantization (PTQ)**: simple weight quantization
- **GPTQ**: fast GPU-friendly quantization using approximate second-order information
- **AWQ (Activation-Aware Weight Quantization)**: considering activations during quantization
- **GGUF/GGML**: CPU-friendly quantization format from llama.cpp
- **Quantization-Aware Training (QAT)**: training with simulated quantization for best quality
- **Hands-on**: quantize a real model and measure size vs quality tradeoffs

You'll quantize a model and benchmark the speed/quality tradeoffs yourself.

**Estimated time**: ~2 hours.

---

### 02.6 LLM Evaluation & LLMOps

**Notebook**: `extras/llmops_evaluation.ipynb`

Systematic evaluation and monitoring of LLM applications in production:

- **Evaluation frameworks**: RAGAS, LLM-as-judge, custom metrics
- **Golden datasets**: building regression test suites for LLM behavior
- **Production monitoring**: tracking response quality, latency, cost, and drift over time
- **A/B testing**: canary deployments and gradual rollouts
- **CI/CD for LLMs**: automated test pipelines that run on every change

Includes a hands-on example building a golden dataset and evaluating a mock LLM against it.

---

## Part 03: Production Applications

**Goal**: Build production-grade LLM applications — prompt engineering, RAG, agents, and deployed systems.

This part moves from model building to application development. You'll learn to engineer prompts, build vector search, create RAG systems, develop agents that use tools, and optimize inference for production.

**Estimated time**: 3 weeks (casual) or 2 weeks (intensive).

---

### 03.1 Prompt Engineering

**Notebook**: `03-production/prompt_engineering.ipynb`

A comprehensive guide to crafting effective prompts for LLMs using 2025/2026 best practices:

- **Zero-shot prompting**: the simplest form — just describe what you want
- **Few-shot prompting**: providing examples in the prompt to guide behavior
- **Chain-of-thought (CoT) prompting**: making the model "show its work" for reasoning tasks
- **Temperature, top-k, top-p**: how each parameter affects output quality and diversity
- **Structured output generation**: getting JSON, lists, and formatted output
- **System prompts vs user prompts**: the distinction in chat models
- **Best practices and common pitfalls**: what works and what doesn't in production

You'll experiment with GPT-2 and practice every prompting technique.

---

### 03.2 Vector Databases

**Notebook**: `03-production/vector_databases.ipynb`

Vector databases store and search embedding vectors efficiently — they're the backbone of RAG and semantic search:

- **What vector databases are**: how they differ from traditional databases
- **Cosine similarity and nearest neighbor search**: the math of finding similar vectors
- **Approximate Nearest Neighbor (ANN)**: HNSW, IVF, product quantization — the algorithms that make vector search fast at scale
- **Building a vector store from scratch**: implementing a simple but functional vector index
- **Using FAISS**: Facebook's industry-standard vector search library for production use

You'll generate embeddings with BERT, index them with FAISS, and build a semantic search engine.

---

### 03.3 RAG Pipeline

**Notebook**: `03-production/rag_pipeline.ipynb`

Retrieval-Augmented Generation (RAG) is the standard architecture for production LLM applications. It lets LLMs answer questions using your own data, overcoming the model's training data cutoff:

- **Document ingestion**: loading and chunking documents (PDF, web pages, markdown, etc.)
- **Embedding generation**: converting chunks to vector embeddings
- **Vector storage (FAISS)**: indexing embeddings for fast retrieval
- **Hybrid search**: combining vector similarity with keyword search (BM25) for better results
- **Cross-encoder reranking**: using a more expensive model to re-rank the top results
- **Generation with context**: feeding retrieved documents into the LLM's context window
- **Complete RAG chatbot**: a full working implementation

You'll build a complete RAG chatbot that answers questions from a custom document collection.

**Dependencies**: `sentence-transformers`, `faiss-cpu`

---

### 03.4 LLM Agents

**Notebook**: `03-production/agents.ipynb`

Agents are LLMs that can use tools, make decisions, and take actions — instead of just generating text, an agent can search the web, do calculations, query databases, and call APIs:

- **Tool-use framework**: defining tools as functions an LLM can call
- **ReAct (Reasoning + Acting)**: the pattern that combines reasoning traces with actions
- **Using a real LLM**: hooking up a local or API-based model to the agent framework
- **Multi-step reasoning**: how agents handle tasks that require multiple steps
- **Observation feedback**: incorporating tool outputs into the next reasoning step
- **Limitations and failure modes**: when agents fail and how to handle it

You'll build an agent from scratch, then extend it with custom tools.

---

### 03.5 Inference Optimization

**Notebook**: `03-production/inference_optimization.ipynb`

Making LLM inference faster and more efficient is critical for production deployment. This notebook covers 2025/2026 state-of-the-art techniques:

- **KV cache**: how autoregressive generation caches key/value tensors to avoid recomputation
- **Speculative decoding**: using a smaller "draft" model to propose tokens that a larger model verifies in parallel
- **Quantization for inference**: applying 8-bit and 4-bit quantization to speed up generation
- **Batch inference**: processing multiple prompts simultaneously for higher throughput
- **FlashAttention**: more memory-efficient attention computation

You'll implement a KV cache and speculative decoding with GPT-2, then benchmark the speed gains.

---

## Part 04: Portfolio Projects

**Goal**: Build 4 production-ready projects for your GitHub portfolio.

Each project has a spec in the project directory, milestone checkpoints with tests, and a deployment guide.

| Project | Description | Key Techniques |
|---------|-------------|----------------|
| **Custom Chatbot** | Domain-specific chatbot with memory | RAG, prompt engineering, streaming |
| **RAG Search Engine** | Semantic search over your documents | Embeddings, vector DB, re-ranking |
| **LLM Agent** | Autonomous agent with tool use | ReAct, function calling, multi-agent |
| **Fine-Tune Your Own** | Custom model for a specific task | LoRA, evaluation, quantization |

See `04-portfolio/projects.md` for full details.

---

## Project Structure

```
LLM-From-Zero-to-Hero/
├── 00-foundations/              # Prerequisites (Python, math)
│   ├── python_for_ml.ipynb
│   ├── math_essentials.ipynb
│   └── exercises/
├── 01-llm-basics/               # Core LLM theory + code
│   ├── tokenization.ipynb
│   ├── embeddings.ipynb
│   ├── attention.ipynb
│   ├── decoding.ipynb
│   ├── transformer.ipynb
│   ├── architectures.ipynb
│   └── quizzes/
├── 02-training/                 # Fine-tuning, alignment, quantization
│   ├── dataset_prep.ipynb
│   ├── finetuning.ipynb
│   ├── evaluation.ipynb
│   ├── alignment.ipynb
│   └── quantization.ipynb
├── 03-production/               # RAG, agents, deployment
│   ├── prompt_engineering.ipynb
│   ├── vector_databases.ipynb
│   ├── rag_pipeline.ipynb
│   ├── agents.ipynb
│   ├── inference_optimization.ipynb
│   └── deployment/
├── 04-portfolio/                # Capstone projects
│   └── projects.md
├── extras/                      # Supplementary guides (LLMOps, security, MCP)
├── .github/workflows/           # CI (notebook testing)
├── requirements.txt             # Core dependencies
├── LICENSE                      # MIT
├── CONTRIBUTING.md              # How to contribute
└── ROADMAP.md                   # Full curriculum plan (8-12 weeks)
```

---

## Weekly Schedule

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

---

## License & Contributing

**License**: MIT — free to use, modify, and share. See [LICENSE](LICENSE).

**Contributing**: See [CONTRIBUTING.md](CONTRIBUTING.md). All contributions welcome, from typo fixes to full module additions. Every notebook has a CI test that validates it runs end-to-end — make sure your contribution passes before submitting.
