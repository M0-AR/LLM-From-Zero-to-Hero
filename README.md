# LLM From Zero to Hero

**The hands-on curriculum for mastering Large Language Models — from absolute
beginner to production-ready practitioner.**

[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-blue)](https://www.python.org/)
[![MIT License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen)](CONTRIBUTING.md)

---

## What This Is

This repository is a **structured, hands-on curriculum** for learning Large
Language Models (LLMs) from scratch. Unlike a link directory, this repo
contains:

- **Original Python notebooks** that teach every concept with working code
- **Exercises and quizzes** at every level to reinforce learning
- **Portfolio projects** with milestone checkpoints you can ship
- **Prerequisite foundations** for absolute beginners (Python, math)

Each module builds on the previous. Start at `00-foundations` and progress
sequentially.

## What This Is NOT

- Not a list of links to other people's content (we have curated resources
  as *supplement*, not *substance*)
- Not a book advertisement
- Not shallow overviews — every concept has a corresponding notebook with
  code you can run

## Prerequisites

Zero. If you can install Python, you can start here. Part 00 teaches
everything you need: Python basics, data handling, and essential math.

## Quick Start

```bash
# Clone the repo
git clone https://github.com/<your-username>/LLM-From-Zero-to-Hero
cd LLM-From-Zero-to-Hero

# Create and activate environment
python3 -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows

# Install dependencies
pip install -r requirements.txt  # (see each notebook for specific deps)

# Launch Jupyter
jupyter notebook
```

## Learning Path

| Part | Description | Level |
|------|-------------|-------|
| [00-foundations](00-foundations/) | Python, math, data basics | Absolute beginner |
| [01-llm-basics](01-llm-basics/) | Tokenization, attention, transformers | Beginner |
| [02-training](02-training/) | Fine-tuning, evaluation, quantization | Intermediate |
| [03-production](03-production/) | RAG, agents, deployment, MCP | Advanced |
| [04-portfolio](04-portfolio/) | Capstone projects with milestones | All levels |

For a detailed day-by-day roadmap, see [ROADMAP.md](ROADMAP.md).

For environment setup, see [SETUP.md](SETUP.md).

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

## Structure

```
LLM-From-Zero-to-Hero/
├── 00-foundations/              # Prerequisites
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
├── 02-training/                 # Fine-tuning, alignment
│   ├── dataset_prep.ipynb
│   ├── finetuning.ipynb
│   ├── evaluation.ipynb
│   ├── alignment.ipynb
│   └── quantization.ipynb
├── 03-production/               # RAG, agents, deployment
│   ├── prompt_engineering.ipynb
│   ├── rag_pipeline.ipynb
│   ├── agents.ipynb
│   ├── inference_optimization.ipynb
│   └── deployment/
├── 04-portfolio/                # Capstone projects
│   └── projects.md
├── extras/                      # Supplementary guides (evaluation, security, MCP)
├── .github/workflows/           # CI (notebook testing)
├── requirements.txt             # Core dependencies
├── LICENSE                      # MIT
├── CONTRIBUTING.md              # How to contribute
└── ROADMAP.md                   # Full curriculum plan (8-12 weeks)
```

## License

MIT — free to use, modify, and share. See [LICENSE](LICENSE).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). All contributions welcome, from
typo fixes to full module additions.
