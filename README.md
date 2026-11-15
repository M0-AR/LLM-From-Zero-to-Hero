# LLM From Zero to Hero

**A working curriculum for large language models: 21 notebooks, 10 live browser labs, a 3D build game, and 30 explained questions. Every concept is computed in front of you, not described in a slide.**

[![Live demo](https://img.shields.io/badge/live-demo-7c5cff?style=flat-square)](https://m0-ar.github.io/LLM-From-Zero-to-Hero/)
[![Notebooks](https://img.shields.io/badge/notebooks-21-22d3ee?style=flat-square)](01-llm-basics/)
[![Interactive labs](https://img.shields.io/badge/labs-10-22d3ee?style=flat-square)](demo/index.html)
[![Questions](https://img.shields.io/badge/quiz-30_explained-22d3ee?style=flat-square)](demo/quiz.html)
[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-3776ab?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-3fb950?style=flat-square)](LICENSE)
[![Notebook CI](https://github.com/M0-AR/LLM-From-Zero-to-Hero/actions/workflows/test-notebooks.yml/badge.svg)](https://github.com/M0-AR/LLM-From-Zero-to-Hero/actions/workflows/test-notebooks.yml)
[![Release](https://img.shields.io/github/v/release/M0-AR/LLM-From-Zero-to-Hero?style=flat-square&color=7c5cff)](https://github.com/M0-AR/LLM-From-Zero-to-Hero/releases)

[![Open the live showcase](assets/img/social-preview.png)](https://m0-ar.github.io/LLM-From-Zero-to-Hero/)

**Live site:** https://m0-ar.github.io/LLM-From-Zero-to-Hero/ · **No install, no signup, no backend.**

---

## Table of contents

- [What this is](#what-this-is)
- [The 30-second version](#the-30-second-version)
- [Try it live](#try-it-live)
- [Beginner Guide — Read this and you are a professional](#-beginner-guide--read-this-and-you-are-a-professional)
- [What you get](#what-you-get)
- [Who this is for](#who-this-is-for)
- [Why this is different](#why-this-is-different)
- [The honesty contract](#the-honesty-contract)
- [Curriculum](#curriculum)
- [The ten live labs](#the-ten-live-labs)
- [The 3D build game](#the-3d-build-game)
- [The quiz arena](#the-quiz-arena)
- [Quick start](#quick-start)
- [Repository map](#repository-map)
- [Deploy it](#deploy-it)
- [Releases and changelog](#releases-and-changelog)
- [Contributing](#contributing)
- [License](#license)

---

## What this is

Most material about large language models is either a slide deck or a 4,000-line script. This repository is the layer in between: small enough to hold in your head, faithful enough to debug against.

You get four things that fit together:

1. **A sequential notebook curriculum.** 21 notebooks, from Python and the math you actually need to attention, training, alignment, quantization, RAG, agents, and deployment. Written from scratch; no link-directory filler.
2. **Ten live browser labs.** Real tokenization, real attention math, real gradients, real BM25, a real agent loop. They run on the CPU in your browser, with no server and no data leaving the page.
3. **A 3D build game.** You wire a transformer from tokens to output, one connection at a time, while a narrator explains what each layer does.
4. **A 30-question quiz with explanations.** Not a certificate. A self-check that tells you which idea you have not actually understood yet.

The whole showcase — labs, game, quiz, this guide — is a static site. Open it from a fork, a file server, or GitHub Pages.

## The 30-second version

If you read nothing else, read this.

- **A language model is a next-token probability machine.** It reads a sequence, assigns a score to every possible next token, and samples one. Repeat. That is the entire loop.
- **Tokens** are subword chunks. "unbelievable" might be `un` + `bel` + `iev` + `able`. Models do arithmetic on token IDs, not letters.
- **Embeddings** turn each token into a vector, so meaning becomes geometry: similar meanings point in similar directions.
- **Attention** lets every token look at every other token and decide what to import. It is a weighted average, where the weights are learned.
- **A transformer** is attention plus a small feed-forward network, wrapped in residual connections and normalization, stacked dozens of times.
- **Training** is gradient descent on next-token prediction: nudge millions of weights so the correct next token gets a higher score.
- **Decoding** is how you pick a token: greedy, temperature, top-k, top-p. This is why the same prompt can produce different answers.
- **RAG** retrieves evidence first, then asks the model to answer with that evidence in the prompt. It reduces invention by changing what the model can see.
- **An agent** is a model in a loop with tools: observe, think, act, observe again.

The one-sentence takeaway: **an LLM is a learned probability distribution over the next token, and every product feature is a way of controlling what goes in and what comes out.**

## Try it live

[**Open the showcase**](https://m0-ar.github.io/LLM-From-Zero-to-Hero/) — the tab bar loads the real lab inside the page, one iframe at a time.

<p align="center">
  <a href="https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/tokenizer.html"><img src="assets/img/gifs/tokenizer.gif" width="32%" alt="Tokenizer lab: text split into tokens with real BPE merges"></a>
  <a href="https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html"><img src="assets/img/gifs/attention.gif" width="32%" alt="Attention lab: attention weights across a sentence"></a>
  <a href="https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/decoding.html"><img src="assets/img/gifs/decoding.gif" width="32%" alt="Decoding lab: sampling tokens with temperature, top-k, and top-p"></a>
</p>

| Lab | What you actually do | Open |
|---|---|---|
| **01 Tokenizer** | Train byte-pair encoding on a corpus, watch merges happen, compare tokens against characters and bytes | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/tokenizer.html) |
| **02 Embeddings** | Move through a 12-D semantic space, measure cosine similarity, solve analogies, inspect a PCA projection | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/embeddings.html) |
| **03 Attention** | Change the query token, switch heads, apply a causal mask, read the attention matrix and its entropy | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html) |
| **04 Transformer** | Walk a token through 15 stages: embedding, attention, residual, LayerNorm, GELU, output distribution | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/transformer.html) |
| **05 Decoding** | Sample the same prompt at different temperatures, top-k and top-p values, and watch the distribution change | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/decoding.html) |
| **06 Training** | Train a real 1→8→1 network with backpropagation, watch the loss fall, pan and zoom the loss curve | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/training.html) |
| **07 RAG Workbench** | Score a corpus with TF-IDF and BM25, inspect sentence-level retrieval, assemble a cited extractive answer | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/rag.html) |
| **08 Agent Loop** | Run a ReAct-style loop with real search, calculator, clock, and unit-conversion tools | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/agents.html) |
| **09 3D Game** | Wire 16 connections across four levels to build a transformer, answer the gate question, run inference | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/game.html) |
| **10 Quiz Arena** | Answer 30 questions across three levels; every answer comes with an explanation | [Launch](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/quiz.html) |

Prefer a grid? [Browse all pages](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/index.html).

---

## 🎓 Beginner Guide — Read this and you are a professional

**Read this and you are a professional.** That is a strong sentence, so here is exactly what it promises: after this guide and the first three labs, you will be able to explain how a modern language model works, from raw text to a deployed answer, without hand-waving. You will know more than most interview candidates.

No math background is assumed. No code is required for this section. When you want the code, every idea links to a notebook and a lab.

### The one mental model to keep

A language model answers one question, over and over:

> Given the text so far, how likely is each possible next token?

Everything else is engineering around that question:

- **Architecture** decides how the text so far is represented.
- **Training** decides the probabilities.
- **Decoding** decides how a token is chosen from those probabilities.
- **Products** decide what text and tools go in, and what happens to the output.

If you can hold that sentence, the rest of the field stops looking like magic.

### The pipeline in six moves

1. **Text becomes tokens.** A tokenizer splits the input into subword units and maps each to an integer. Common words are one token; rare words are several. ([Lab 01](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/tokenizer.html) · [notebook](01-llm-basics/tokenization.ipynb))
2. **Tokens become vectors.** An embedding table turns each token ID into a list of numbers. Position information is added so the model knows order. ([Lab 02](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/embeddings.html) · [notebook](01-llm-basics/embeddings.ipynb))
3. **Vectors exchange information.** In each attention layer, every token forms a query, a key, and a value. Queries are compared with keys, the scores are normalized with softmax, and the values are averaged with those weights. ([Lab 03](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html) · [notebook](01-llm-basics/attention.ipynb))
4. **The representation is refined.** Attention output is added back to the stream (a residual connection), normalized, passed through a feed-forward network, and added back again. Stack this block and you have a transformer. ([Lab 04](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/transformer.html) · [notebook](01-llm-basics/transformer.ipynb))
5. **A probability distribution comes out.** The final vector is projected onto the vocabulary. Softmax turns the scores into probabilities over the next token. ([Lab 05](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/decoding.html) · [notebook](01-llm-basics/decoding.ipynb))
6. **A token is chosen, then the loop repeats.** Greedy picks the top token. Temperature rescales the distribution. Top-k and top-p cut off the tail. The chosen token is appended and the model runs again. ([notebook](01-llm-basics/decoding.ipynb))

That is a complete forward pass. Training is the same pass with a twist: compare the predicted distribution with the correct next token, compute the loss, and use gradients to move every weight slightly in the helpful direction. ([Lab 06](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/training.html) · [notebook](02-training/finetuning.ipynb))

### Ten ideas, in plain words

| Idea | Plain-language meaning | Where to touch it |
|---|---|---|
| **Token** | The unit the model reads. Usually a word piece, not a word and not a character. | [Tokenizer lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/tokenizer.html) |
| **Embedding** | A list of numbers representing meaning. Similar meanings end up close together. | [Embeddings lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/embeddings.html) |
| **Attention** | A learned, weighted lookup: each token decides which other tokens matter right now. | [Attention lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html) |
| **Head** | One attention pattern. Multiple heads can track different relationships at once. | [Attention lab, switch heads](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html) |
| **Causal mask** | A rule that hides future tokens so the model cannot cheat during training. | [Attention lab, causal toggle](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html) |
| **Residual connection** | Add the input back to the output so information and gradients can flow through deep stacks. | [Transformer lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/transformer.html) |
| **Softmax** | Turns arbitrary scores into positive numbers that sum to one — a probability distribution. | [Transformer lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/transformer.html) |
| **Loss** | One number measuring how wrong the predicted distribution was. Training tries to lower it. | [Training lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/training.html) |
| **Fine-tuning** | Continue training a pretrained model on your data so its behavior fits your task. | [Fine-tuning notebook](02-training/finetuning.ipynb) |
| **RAG** | Retrieve relevant text first, put it in the prompt, then answer from it. | [RAG lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/rag.html) |

### Your first 90 minutes

Do this in order. Do not install anything.

1. **Minute 0–10 — Tokenizer.** Open the [Tokenizer lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/tokenizer.html). Paste a sentence you care about. Look at how many tokens it becomes. Try a rare word and a piece of code. Notice that the model never sees your letters.
2. **Minute 10–20 — Embeddings.** Open the [Embeddings lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/embeddings.html). Find two words that are close and two that are far. Change one vector and watch similarity move.
3. **Minute 20–35 — Attention.** Open the [Attention lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html). Click a token and read its row. Turn the causal mask on. Ask yourself: why must training hide the future?
4. **Minute 35–50 — Transformer.** Open the [Transformer lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/transformer.html). Step through the 15 stages slowly. This is the whole model on one screen.
5. **Minute 50–65 — Training.** Open the [Training lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/training.html). Press Train. Watch the loss fall. Then break it: raise the learning rate and watch it fail. That failure is the lesson.
6. **Minute 65–80 — Decoding.** Open the [Decoding lab](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/decoding.html). Generate at low and high temperature. Predict which setting will repeat itself before you run it.
7. **Minute 80–90 — Quiz.** Open the [Quiz Arena](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/quiz.html). Take the beginner set. Read every explanation, including the ones you got right.

### A twelve-day plan

| Day | Focus | Deliverable |
|---|---|---|
| 1 | Tokens and embeddings | Explain why "strawberry" is hard to count letters in |
| 2 | Attention | Draw the Q·K·V flow from memory |
| 3 | Transformer block | Explain residual + LayerNorm + feed-forward |
| 4 | Training | Explain loss, gradient, learning rate, overfitting |
| 5 | Decoding | Explain temperature, top-k, top-p, and when each hurts |
| 6 | Architectures | Compare encoder-only, decoder-only, encoder-decoder |
| 7 | Fine-tuning | Explain LoRA and why it saves memory |
| 8 | Evaluation | Explain perplexity, a golden set, and LLM-as-judge |
| 9 | Quantization | Explain the quality/size/speed trade-off |
| 10 | RAG | Explain retrieval, chunking, reranking, citations |
| 11 | Agents | Explain ReAct, tool calls, and failure modes |
| 12 | Deployment | Explain KV cache, batching, and what you would monitor |

The notebooks for each day are listed in the [curriculum](#curriculum). The labs are linked above and run in the browser.

### How to explain it out loud

Interviewers rarely ask for a definition. They ask you to reason. Practice these five answers until they are boring:

1. **"Why does attention beat an RNN?"** Because every token can reach every other token in one step, so long-range dependencies do not have to survive a chain of hidden states. It also parallelizes across positions during training.
2. **"Why divide by the square root of the head dimension?"** Dot products grow with dimension, which pushes softmax into saturated regions with tiny gradients. Scaling keeps the scores in a usable range.
3. **"Why does LoRA save memory?"** The base weights stay frozen; only two small low-rank matrices are trained. Optimizer state and gradients shrink dramatically, and the adapters are small enough to ship separately.
4. **"Why does RAG reduce hallucination?"** It changes the evidence available at generation time. The model can still misread the evidence, so retrieval quality and citation checks matter, but it is no longer answering from memory alone.
5. **"Why is temperature not a creativity knob?"** It rescales the same distribution. It changes how often low-probability tokens are chosen, not whether the model knows anything new. High temperature can make output worse, not more insightful.

If you can give those five answers with an example from the labs, you will outperform most candidates who have only read summaries.

### What this guide deliberately does not claim

- The labs use small matrices and fixed weights so they run instantly. The **operations** are real; the **scale** is not.
- The curriculum is a strong foundation, not a replacement for training a frontier model. You will not pretrain a GPT-4 competitor on a laptop.
- The quiz is a self-check, not a certification. It has no proctoring and no credential.

That boundary is the point. You should always know which part of a demo is the real mechanism and which part is there to keep the page fast. Every lab states its own boundary on the page.

---

## What you get

| Asset | Count | Where |
|---|---|---|
| Sequential notebooks | **21** | `00-foundations` → `04-portfolio` |
| Live browser labs | **10** | [`demo/`](demo/index.html) |
| 3D build game | **1** | [`demo/game.html`](demo/game.html) |
| Explained quiz questions | **30** | [`demo/quiz.html`](demo/quiz.html) |
| Portfolio project briefs | **4** | [`04-portfolio/projects.md`](04-portfolio/projects.md) |
| Deployment template | **1** | [`03-production/03_06_deployment`](03-production/03_06_deployment) |
| License | **MIT** | [`LICENSE`](LICENSE) |

The notebooks are original and runnable. The labs are static HTML, CSS, and JavaScript. The site has no backend, no analytics, and no accounts.

## Who this is for

- **Learners and career switchers.** You want a path that starts at "what is a vector" and ends with a deployed model and an agent. Every lab is a checkpoint you can explain out loud.
- **Engineers.** You want original NumPy and PyTorch implementations, a FastAPI deployment template, and labs whose math you can inspect in the page source.
- **Founders and product leads.** You need to explain what attention is, why RAG hallucinates less, and where cost comes from — without hand-waving in a board deck.
- **Researchers and reviewers.** You want the simplifications disclosed per lab, not hidden. The operations are faithful; the dimensions are deliberately small.
- **Teachers and workshop leads.** You need zero-install material you can project. Open a tab, ask the room to predict the next token, then change the temperature and let the argument start.
- **Teams.** You want a forkable static site. Add your own corpus to the RAG workbench or point the agent loop at internal tools. MIT licensed.

## Why this is different

| Dimension | Typical link list | This repository |
|---|---|---|
| Substance | External links | 21 original notebooks with runnable code |
| Demo | Screenshots or videos | 10 live labs computing in your browser |
| Progression | Flat list | Sequential parts that build on each other |
| Assessment | None | 30 explained questions + exercises with solutions |
| Portfolio | Blog links | 4 project briefs with milestones |
| Honesty | Unstated simplifications | Per-lab "what is real" contract |
| Dependencies for the demo | Account, API key, GPU | None — static files, CPU only |

## The honesty contract

Every lab has a visible note that separates **computed for real** from **deliberately simplified**:

| Lab | Computed for real | Deliberately simplified |
|---|---|---|
| Tokenizer | BPE training and encoding, merge order, token IDs | One built-in corpus, vocabulary capped for speed |
| Embeddings | PCA, cosine similarity, analogy arithmetic | 36 hand-authored 12-D vectors, not a trained model |
| Attention | Q·K·V projections, scaled dot products, softmax, causal mask, entropy | Tiny head dimension, fixed projection weights |
| Transformer | LayerNorm, GELU, residuals, attention, softmax prediction | One block, one token path, small dimensions |
| Decoding | Temperature, top-k, top-p, sampling, entropy | Bigram distribution instead of a full LM head |
| Training | Forward pass, analytic gradients, gradient descent, loss history | 1→8→1 network, scalar regression task |
| RAG | TF-IDF, BM25, sentence scoring, cited extractive answers | Small corpus, no neural reranker |
| Agents | Observe → think → act loop with executing tools | Rule-based planner, not an LLM controller |
| 3D game | WebGL rendering, raycast interaction, quiz gates | 16 illustrative connections, not a trained model |
| Quiz | 30 questions, explanations, offline scoring | Self-check, not a certification |

The full version lives on the [live page](https://m0-ar.github.io/LLM-From-Zero-to-Hero/#honest).

---

## Curriculum

Start at Part 00 and move forward. Estimated times are for a focused beginner; experienced readers can skim.

### Part 00 — Foundations (about 1 week)

For absolute beginners: the Python and math actually used later, taught with LLM examples.

| Notebook | What it covers | Time |
|---|---|---|
| [python_for_ml.ipynb](00-foundations/python_for_ml.ipynb) | Python basics, data structures, NumPy, Pandas, plotting | ~4 h |
| [math_essentials.ipynb](00-foundations/math_essentials.ipynb) | Vectors, dot products, matrices, softmax, cross-entropy, gradients | ~3 h |
| [exercises.ipynb](00-foundations/exercises/exercises.ipynb) | Graded exercises with [solutions](00-foundations/exercises/solutions/solutions.ipynb) | ~2 h |

### Part 01 — LLM basics (about 2 weeks)

The core theory, built from scratch.

| Notebook | What you build | Time |
|---|---|---|
| [tokenization.ipynb](01-llm-basics/tokenization.ipynb) | A byte-pair encoder; compare it with a production tokenizer | ~2 h |
| [embeddings.ipynb](01-llm-basics/embeddings.ipynb) | Token and positional embeddings; cosine similarity; PCA view | ~2 h |
| [attention.ipynb](01-llm-basics/attention.ipynb) | Scaled dot-product and multi-head attention from scratch | ~3 h |
| [transformer.ipynb](01-llm-basics/transformer.ipynb) | A small transformer encoder-decoder in NumPy | ~4 h |
| [decoding.ipynb](01-llm-basics/decoding.ipynb) | Greedy, beam, top-k, top-p, temperature | ~2 h |
| [architectures.ipynb](01-llm-basics/architectures.ipynb) | Encoder-only, decoder-only, encoder-decoder, modern variants | ~2 h |

### Part 02 — Training (about 3 weeks)

Turn a pretrained model into one that fits your task.

| Notebook | What you build | Time |
|---|---|---|
| [dataset_prep.ipynb](02-training/dataset_prep.ipynb) | Instruction datasets: formats, filtering, deduplication | ~3 h |
| [finetuning.ipynb](02-training/finetuning.ipynb) | Full fine-tuning, LoRA, QLoRA, a working training loop | ~4 h (GPU suggested) |
| [evaluation.ipynb](02-training/evaluation.ipynb) | Perplexity, benchmarks, LLM-as-judge, evaluation pipelines | ~3 h |
| [alignment.ipynb](02-training/alignment.ipynb) | RLHF, reward modeling, DPO with TRL | ~3 h |
| [quantization.ipynb](02-training/quantization.ipynb) | PTQ, GPTQ, AWQ, GGUF, QAT; measure size vs quality | ~2 h |

### Part 03 — Production (about 3 weeks)

Ship an application, not just a model.

| Notebook | What you build | Time |
|---|---|---|
| [prompt_engineering.ipynb](03-production/prompt_engineering.ipynb) | Zero-shot, few-shot, chain-of-thought, structured output | ~2 h |
| [vector_databases.ipynb](03-production/vector_databases.ipynb) | ANN search from scratch, then FAISS semantic search | ~3 h |
| [rag_pipeline.ipynb](03-production/rag_pipeline.ipynb) | Chunking, hybrid search, reranking, a cited RAG chatbot | ~4 h |
| [agents.ipynb](03-production/agents.ipynb) | Tool definitions, ReAct, multi-step reasoning, failure modes | ~3 h |
| [inference_optimization.ipynb](03-production/inference_optimization.ipynb) | KV cache, speculative decoding, batching, FlashAttention | ~3 h |
| [llmops_evaluation.ipynb](extras/llmops_evaluation.ipynb) | Golden datasets, monitoring, A/B tests, CI for LLM behavior | ~2 h |

### Part 04 — Portfolio (about 3 weeks)

Four project briefs with milestones. Each one is designed to be shown in an interview.

| Project | What it demonstrates |
|---|---|
| **Custom chatbot** | RAG, prompt engineering, streaming, memory |
| **RAG search engine** | Embeddings, vector database, reranking, citations |
| **LLM agent** | ReAct, function calling, tool design, failure handling |
| **Fine-tune your own** | LoRA, evaluation, quantization, model card |

Full briefs: [`04-portfolio/projects.md`](04-portfolio/projects.md).

## The ten live labs

The labs are the fastest way to build intuition because you change one variable and watch the output move. All ten run offline, on the CPU, in a static page.

| # | Lab | Real computation | You control |
|---|---|---|---|
| 01 | [Tokenizer](demo/tokenizer.html) | BPE training and encoding | Corpus, presets, merges |
| 02 | [Embeddings](demo/embeddings.html) | PCA, cosine similarity, analogies | Vectors, query, analogy |
| 03 | [Attention](demo/attention.html) | Q·K·V, softmax, causal mask, entropy | Query token, head, mask |
| 04 | [Transformer](demo/transformer.html) | LayerNorm, GELU, residuals, softmax | Sentence, stage, token |
| 05 | [Decoding](demo/decoding.html) | Temperature, top-k, top-p, sampling | Prompt, temperature, k, p |
| 06 | [Training](demo/training.html) | Backpropagation, gradient descent | Learning rate, data, steps |
| 07 | [RAG Workbench](demo/rag.html) | TF-IDF, BM25, sentence ranking, citations | Query, retrieval method, corpus |
| 08 | [Agent Loop](demo/agents.html) | Observe-think-act loop, tool execution | Task, tool approval steps |
| 09 | [3D Game](demo/game.html) | WebGL, raycasting, quiz gates | Connections, levels, inference |
| 10 | [Quiz Arena](demo/quiz.html) | 30 questions, offline scoring | Level, answers, review |

### How the live showcase works

`preview.html` is a tab interface, not a video. Each tab loads the real page into an iframe **only when selected**. Keyboard users can move with `Left`, `Right`, `Home`, and `End`. If a browser blocks iframes, the poster and "Open full screen" link still get you there.

There is no analytics, no cookie banner, and no external service. Text you type stays in the page.

## The 3D build game

[`demo/game.html`](demo/game.html) is a four-level build game. You wire tokens into an embedding layer, embeddings into attention, attention into a feed-forward block, and the output into a prediction. Each level ends with a concept question. The narration explains what the connection you just made actually does.

It is a teaching model, not a trained network: 16 connections and illustrative weights. The rendering, raycast interaction, and quiz gates are real.

## The quiz arena

[`demo/quiz.html`](demo/quiz.html) contains 30 questions at three levels. Every answer — right or wrong — comes with an explanation. The beginner set covers definitions and tokenization; intermediate covers training and evaluation; advanced covers RoPE, KV cache, and quantization trade-offs.

The sampler on the live page draws five questions from the same bank. Use it as a warm-up before an interview, or as a review after Part 02.

---

## Quick start

### Run the live site (zero install)

```bash
git clone https://github.com/M0-AR/LLM-From-Zero-to-Hero.git
cd LLM-From-Zero-to-Hero
python3 -m http.server 8000
# open http://localhost:8000/preview.html
```

Any static server works. The site has no build step.

### Run the notebooks

```bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
jupyter lab
```

Then open `00-foundations/python_for_ml.ipynb` and work forward. Some Part 02 notebooks benefit from a GPU; they detect CUDA automatically and fall back to CPU. Free Colab is enough for the small-model examples.

### Run the deployment template

The FastAPI template in [`03-production/03_06_deployment`](03-production/03_06_deployment) turns a model into an HTTP service:

```bash
cd 03-production/03_06_deployment
pip install -r requirements.txt
uvicorn app:app --reload
```

A `Dockerfile` and deployment notes are in the same directory.

### Troubleshooting

| Problem | Fix |
|---|---|
| `python3` missing | Install Python 3.10 or newer |
| Notebook kernel dies on Part 02 | Use a GPU runtime or a smaller model |
| Port 8000 already in use | `python3 -m http.server 8080` |
| Lab page blank in an embedded viewer | Open the lab full screen; some viewers block iframes |
| `faiss-cpu` install fails | Use Python 3.10–3.12, or a Conda environment |

## Repository map

```
LLM-From-Zero-to-Hero/
├── preview.html                 # Live showcase: labs, hero, quiz, FAQ
├── index.html                   # Redirect to preview.html
├── assets/                      # Site CSS, JS, images, GIFs, poster art
├── demo/                        # Ten live labs + gallery (static, no backend)
│   ├── tokenizer.html           # 01 real BPE
│   ├── embeddings.html          # 02 PCA / cosine / analogies
│   ├── attention.html           # 03 Q·K·V, heads, causal mask
│   ├── transformer.html         # 04 stage-by-stage forward pass
│   ├── decoding.html            # 05 sampling controls
│   ├── training.html            # 06 real gradients
│   ├── rag.html                 # 07 TF-IDF / BM25 workbench
│   ├── agents.html              # 08 ReAct loop with tools
│   ├── game.html                # 09 3D build game
│   ├── quiz.html                # 10 30-question arena
│   └── assets/                  # Shared lab CSS, JS, question bank
├── 00-foundations/              # Python, math, exercises + solutions
├── 01-llm-basics/               # Tokenization → architectures
├── 02-training/                 # Data, fine-tuning, evaluation, alignment, quantization
├── 03-production/               # Prompting, vector DBs, RAG, agents, inference, deployment
├── 04-portfolio/                # Four project briefs
├── extras/                      # LLMOps and evaluation
├── docs/                        # Facilitator guide and architecture notes
├── .github/workflows/           # Notebook CI, release, container image
├── requirements.txt
├── ROADMAP.md
├── SETUP.md
├── CONTRIBUTING.md
├── CHANGELOG.md
└── LICENSE
```

## Deploy it

### This repository

The live site deploys from the `main` branch root through GitHub Pages. There is no build step and no Actions minutes used for deployment. `.nojekyll` tells Pages to serve the files as-is.

### Your own fork

1. Fork the repository.
2. Open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Open `https://<user>.github.io/LLM-From-Zero-to-Hero/`.

The root `index.html` redirects to `preview.html`, so the short URL works.

### Container image

A release also publishes an nginx image that serves the static site:

```bash
docker run --rm -p 8080:80 ghcr.io/m0-ar/llm-from-zero-to-hero:latest
# open http://localhost:8080
```

### Other hosts

Netlify, Cloudflare Pages, Vercel, and S3 all work unchanged: publish the repository root as a static site. Keep `.nojekyll` for Pages; it is harmless elsewhere.

## Releases and changelog

Releases are tagged and listed on the [Releases page](https://github.com/M0-AR/LLM-From-Zero-to-Hero/releases). The history, including what changed in each version, is in [`CHANGELOG.md`](CHANGELOG.md). The project follows semantic versioning for the site and curriculum.

## Contributing

Contributions are welcome: typo fixes, clearer explanations, new exercises, new labs, bug reports. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) first.

Two practical rules:

- Notebooks must parse cleanly and run where their dependencies are available; CI validates every notebook file on each change.
- Labs must stay backend-free and must state what is real versus simplified.

Open an issue with the template that fits, or start a discussion if you are unsure.

## License

MIT. Use it, fork it, teach with it, ship it. See [`LICENSE`](LICENSE).

---

**Author:** Mohamad Al-Ashmar · **Live site:** https://m0-ar.github.io/LLM-From-Zero-to-Hero/ · **Questions:** [open an issue](https://github.com/M0-AR/LLM-From-Zero-to-Hero/issues/new/choose)
