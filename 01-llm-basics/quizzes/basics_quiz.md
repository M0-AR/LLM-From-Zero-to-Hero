# Part 01: LLM Basics Quiz

Test your understanding before moving to Part 02.

**Each question has one correct answer.**

---

### Q1: What does BPE (Byte-Pair Encoding) do?

a) Encodes images into text
b) Iteratively merges the most frequent character pairs into subword tokens
c) Converts text directly to word-level tokens
d) Encrypts text for secure transmission

<details>
<summary>Answer</summary>
**b**. BPE starts with characters and repeatedly merges the most frequent
adjacent pairs. The result is subword tokens that balance vocabulary size
with coverage.
</details>

---

### Q2: In attention, what do Q, K, and V stand for?

a) Quality, Knowledge, Value
b) Query, Key, Value
c) Question, Knowledge, Verification
d) Quick, Kind, Valid

<details>
<summary>Answer</summary>
**b**. Query (what the token is looking for), Key (what the token offers),
Value (the information the token contributes).
</details>

---

### Q3: Why do we scale the dot product by sqrt(d_k) in attention?

a) To make the numbers bigger
b) To prevent the softmax from becoming too peaked when d_k is large
c) To ensure the output has the right dimension
d) To speed up computation

<details>
<summary>Answer</summary>
**b**. Without scaling, large d_k causes dot products with large variance,
pushing softmax into regions with extremely small gradients.
</details>

---

### Q4: What does causal masking do in decoder-only transformers?

a) Prevents the model from seeing any tokens
b) Prevents each token from attending to future tokens
c) Makes the model twice as fast
d) Removes punctuation from the input

<details>
<summary>Answer</summary>
**b**. Causal masking sets attention scores for future positions to -inf,
so each token can only attend to itself and earlier tokens. This is
essential for autoregressive generation.
</details>

---

### Q5: What is the difference between an encoder-only and decoder-only architecture?

a) Encoder-only has no attention; decoder-only has no feed-forward layers
b) Encoder-only uses bidirectional attention (for understanding);
  decoder-only uses causal attention (for generation)
c) Encoder-only is for images; decoder-only is for text
d) There is no difference

<details>
<summary>Answer</summary>
**b**. BERT is encoder-only (bidirectional attention, good for
classification/NER). GPT is decoder-only (causal attention, good for
text generation). T5 is encoder-decoder (both).
</details>

---

### Q6: What problem do positional encodings solve?

a) They make the model run faster
b) Attention has no inherent notion of token order, so position
  information must be added explicitly
c) They reduce the vocabulary size
d) They prevent overfitting

<details>
<summary>Answer</summary>
**b**. Unlike RNNs which process tokens sequentially, attention processes
all tokens in parallel. Positional encodings are added to token embeddings
to give the model information about token positions.
</details>

---

### Q7: What does the temperature parameter control during text generation?

a) The speed of generation
b) How random the output is — lower = more deterministic, higher = more diverse
c) The length of the generated text
d) The vocabulary size

<details>
<summary>Answer</summary>
**b**. Temperature scales logits before softmax. Low temperature (e.g., 0.1)
makes the probability distribution peaked (deterministic). High temperature
(e.g., 2.0) flattens the distribution (more random/diverse).
</details>

---

**Score guide:**
- 7/7: Ready for Part 02
- 5-6/7: Review the relevant notebooks
- Below 5: Revisit `attention.ipynb` and `transformer.ipynb` before proceeding
