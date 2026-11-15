# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — 2026-11-16

The first public showcase release: the curriculum, ten live labs, the 3D build game, the quiz arena, and the documentation that ties them together.

### Added

- **Live showcase** (`preview.html`): ARIA-compliant lab tabs, one lazily loaded iframe at a time, poster fallback, full-screen links, keyboard navigation, frequent-questions section, and a five-question sampler from the quiz bank.
- **Ten live labs** under `demo/`:
  - Tokenizer with real byte-pair encoding, merge visualization, and character/token/byte comparison.
  - Embeddings with a 12-dimensional semantic space, cosine similarity, analogies, and PCA projection.
  - Attention with real Q·K·V projections, multiple heads, a causal mask, and attention entropy.
  - Transformer with a 15-stage forward-pass walkthrough, including LayerNorm, GELU, residuals, and the output distribution.
  - Decoding with temperature, top-k, top-p, live sampling, and distribution inspection.
  - Training with a real 1→8→1 network, analytic gradients, learning-rate controls, and a pannable loss chart.
  - RAG workbench with TF-IDF and BM25 retrieval, sentence-level scoring, and cited extractive answers.
  - Agent loop with a real observe-think-act cycle and executable search, calculator, clock, and conversion tools.
- **3D build game** (`demo/game.html`): four levels, sixteen connections, raycast interaction, narrated concept explanations, and quiz gates.
- **Quiz arena** (`demo/quiz.html`): 30 questions across three levels, each with an explanation.
- **Documentation**: a beginner guide inside the README, a facilitator guide for workshops, and architecture notes for the static site.
- **Assets**: poster images for every lab, three demonstration GIFs, a 1280×640 social preview, and a favicon.
- **Automation**: tagged-release workflow, container image pipeline publishing to GitHub Container Registry, and the existing notebook CI.

### Changed

- README rewritten around the live showcase, with real counts, a plain-language beginner path, per-lab honesty notes, and user stories for six audiences.
- Root `index.html` redirects to the live showcase so the short Pages URL works.

### Fixed

- Transformer lab: the "Jump to" layer control now binds after the element map is built.
- Lab pages: explicit favicon links remove the default browser 404 request.

[1.0.0]: https://github.com/M0-AR/LLM-From-Zero-to-Hero/releases/tag/v1.0.0
