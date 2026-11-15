# Facilitator guide

A practical run sheet for teaching with this repository. Everything here works with nothing installed: a browser, a projector, and the live site.

Live site: https://m0-ar.github.io/LLM-From-Zero-to-Hero/

## Formats

| Format | Time | Use |
|---|---|---|
| Lightning tour | 20 min | Show four labs, one idea each |
| Standard workshop | 60 min | Tokenizer → attention → training → decoding |
| Deep workshop | 90 min | The 60-minute path plus RAG and the agent loop |
| Study group | 4 × 45 min | Split the beginner guide into four sessions |
| Interview drill | 30 min | Quiz arena plus the five out-loud answers |

## Before the room arrives

1. Open the showcase and click every tab once. This preloads nothing — each lab loads on demand — but confirms the room's network can reach the site.
2. Have the [Tokenizer](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/tokenizer.html) and [Attention](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/attention.html) labs open in separate tabs as backup.
3. If the network is unreliable, clone the repository and run `python3 -m http.server 8000` locally. Every lab works offline after the first load.
4. Ask one question to the room before you begin: *"When ChatGPT answers you, what is it actually doing?"* Write the answers down. Return to them at the end.

## The 60-minute run sheet

| Minute | Segment | What you do | What the room does |
|---|---|---|---|
| 0–5 | Frame the problem | Ask the opening question; write answers on the board | Commit to a guess |
| 5–15 | Tokens | Open the Tokenizer lab, paste a sentence, point at the token count | Predict how many tokens a rare word uses |
| 15–25 | Embeddings | Open the Embeddings lab, compare two words, run an analogy | Name a pair they expect to be close |
| 25–40 | Attention | Open the Attention lab, click a token, toggle the causal mask | Predict which token the pronoun attends to |
| 40–50 | Training | Open the Training lab, press Train, then raise the learning rate | Explain what went wrong when the loss exploded |
| 50–58 | Decoding | Open the Decoding lab, sample at low and high temperature | Predict which output will repeat |
| 58–60 | Close | Return to the opening answers; correct one misconception per person | Rewrite their original answer |

## The 90-minute extension

Add these after decoding:

- **RAG (15 min).** Open the [RAG workbench](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/rag.html). Ask a question, inspect the ranked documents, then delete the top document and run again. The answer changes because the evidence changed. This is the clearest demonstration of why retrieval quality matters.
- **Agents (15 min).** Open the [Agent loop](https://m0-ar.github.io/LLM-From-Zero-to-Hero/demo/agents.html). Give it a task that needs two tools. Point out the observation step: the loop is not magic, it is structured text plus tool calls.

## Discussion prompts that work

- Why can a model be confident and wrong at the same time?
- What does the tokenizer make easy, and what does it make hard? (Letter counting, arithmetic, rare names.)
- If attention is a weighted average, where does the "understanding" come from?
- Why is a lower loss not always a better product?
- What would you monitor after deploying a RAG system for a customer?

## Exercises without notebooks

1. **Token budget.** Ask each person to write a 40-word paragraph and estimate its token count. Compare with the lab. Discuss why pricing is per token.
2. **Attention Detective.** Give a sentence with a pronoun. Each person writes which noun the pronoun refers to, then checks the attention row. Disagreement is the lesson.
3. **Temperature Taste Test.** Generate the same prompt at 0.2 and 1.2. Vote on which is better for a customer email and which is better for brainstorming. Neither is universally correct.
4. **Break the Trainer.** Raise the learning rate until training diverges. Ask the room to describe the failure in one sentence without using the word "overfitting" unless it applies.
5. **Retrieval Audit.** In the RAG lab, find a query where the top document is not the most useful one. Explain why BM25 and a human disagree.

## Accessibility and inclusion

- The showcase tabs support `Left`, `Right`, `Home`, and `End`. Every lab is a normal page with a skip link and visible focus.
- Labs respect `prefers-reduced-motion`. Animations become static or immediate.
- No lab requires audio. The 3D game's narration is optional; captions and text explanations carry the same content.
- No account, no email, and no data leaves the browser. This matters for classrooms with privacy rules.
- If a participant cannot use a mouse, the game has a "build panel" of real buttons below the 3D scene.

## After the session

- Point people to the [beginner guide](../README.md#-beginner-guide--read-this-and-you-are-a-professional) for the written path.
- Assign one notebook from Part 01, not all six.
- Ask for one sentence: "The thing I can now explain is ___." Collect them; they show you what landed.
