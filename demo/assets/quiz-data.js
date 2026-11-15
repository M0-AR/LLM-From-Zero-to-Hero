/* Shared question bank. Every answer is explained. Used by the Quiz Arena and the showcase. */
window.QUIZ_LEVELS = ["Beginner", "Intermediate", "Advanced"];

window.QUIZ_QUESTIONS = [
  {
    id: "b01", level: "Beginner", topic: "Tokenization",
    q: "What does a tokenizer do?",
    options: [
      "Converts text into integer token IDs the model can process",
      "Translates text from one human language to another",
      "Stores the model's weights on disk",
      "Compresses images before training"
    ],
    answer: 0,
    why: "A tokenizer splits text into tokens and maps each token to an integer ID. Those IDs index the model's embedding table."
  },
  {
    id: "b02", level: "Beginner", topic: "Tokenization",
    q: "Why do modern LLMs use subword tokenization instead of whole words?",
    options: [
      "It makes every sentence exactly 10 tokens",
      "It balances vocabulary size against sequence length and handles rare words",
      "It removes the need for embeddings",
      "It guarantees perfect spelling"
    ],
    answer: 1,
    why: "Subwords keep the vocabulary manageable while representing rare or unseen words as pieces, instead of a single unknown token."
  },
  {
    id: "b03", level: "Beginner", topic: "Embeddings",
    q: "What is an embedding?",
    options: [
      "A compressed image thumbnail",
      "A dense vector that represents a token's meaning",
      "A database index",
      "A type of neural network layer that deletes tokens"
    ],
    answer: 1,
    why: "An embedding maps a discrete token to a dense vector. Directions in that space tend to capture meaning and relationships."
  },
  {
    id: "b04", level: "Beginner", topic: "Attention",
    q: "What does self-attention let a model do?",
    options: [
      "Run faster by skipping layers",
      "Weigh how relevant every token is to every other token",
      "Translate audio into text",
      "Memorize the training set exactly"
    ],
    answer: 1,
    why: "Each token builds a query and compares it with keys from other tokens. The resulting weights decide which values it mixes into its new representation."
  },
  {
    id: "b05", level: "Beginner", topic: "Position",
    q: "Why do transformers need positional information?",
    options: [
      "Self-attention alone is permutation-invariant, so word order would be lost",
      "To make the model larger",
      "To convert tokens into images",
      "To prevent the model from using attention"
    ],
    answer: 0,
    why: "Attention treats its inputs as an unordered set. Positional encodings or learned position embeddings inject order so 'dog bites man' differs from 'man bites dog'."
  },
  {
    id: "b06", level: "Beginner", topic: "Softmax",
    q: "What does softmax do to a vector of scores?",
    options: [
      "Sorts the scores from largest to smallest",
      "Turns them into positive numbers that sum to 1",
      "Deletes negative scores",
      "Rounds every score to an integer"
    ],
    answer: 1,
    why: "Softmax exponentiates scores and normalizes by their sum. The result is a probability distribution, used for attention weights and next-token probabilities."
  },
  {
    id: "b07", level: "Beginner", topic: "Architecture",
    q: "What are the two main sublayers inside a standard transformer block?",
    options: [
      "A tokenizer and a database",
      "Multi-head attention and a position-wise feed-forward network",
      "A CNN and an RNN",
      "A reward model and a policy"
    ],
    answer: 1,
    why: "Each block applies multi-head attention, then a small feed-forward network. Residual connections and normalization surround both sublayers."
  },
  {
    id: "b08", level: "Beginner", topic: "Decoding",
    q: "What does raising the sampling temperature do?",
    options: [
      "Makes the output distribution flatter and more random",
      "Makes the model train faster",
      "Shrinks the vocabulary",
      "Forces the model to pick the most likely token"
    ],
    answer: 0,
    why: "Higher temperature divides logits by a larger number, flattening the distribution. Lower temperature sharpens it; temperature 0 is effectively greedy."
  },
  {
    id: "b09", level: "Beginner", topic: "Context",
    q: "What is a model's context window?",
    options: [
      "The maximum number of tokens it can attend to at once",
      "The size of its training dataset",
      "The number of GPUs used for inference",
      "The width of the browser window"
    ],
    answer: 0,
    why: "The context window is the token budget for the prompt plus generated output. Information outside it is not directly visible to the model."
  },
  {
    id: "b10", level: "Beginner", topic: "RAG",
    q: "What problem does Retrieval-Augmented Generation (RAG) primarily solve?",
    options: [
      "Making the model smaller",
      "Giving the model access to external, up-to-date knowledge at answer time",
      "Replacing the tokenizer",
      "Training a model without data"
    ],
    answer: 1,
    why: "RAG retrieves relevant documents and inserts them into the prompt, so the model can ground answers in external knowledge instead of relying only on its weights."
  },

  {
    id: "i01", level: "Intermediate", topic: "Attention",
    q: "Which formula describes scaled dot-product attention?",
    options: [
      "softmax(QKᵀ / √d_k) V",
      "softmax(Q + K + V)",
      "QKᵀV without normalization",
      "sigmoid(Q) · sigmoid(K) · V"
    ],
    answer: 0,
    why: "Scores are QKᵀ scaled by 1/√d_k, passed through softmax, then used to weight V. Scaling controls the variance of the dot products."
  },
  {
    id: "i02", level: "Intermediate", topic: "Attention",
    q: "Why divide attention scores by √d_k?",
    options: [
      "To make the matrix smaller on disk",
      "To keep dot products from growing large and saturating the softmax",
      "To remove the need for values (V)",
      "To enforce a causal mask"
    ],
    answer: 1,
    why: "As dimensionality grows, dot products tend to grow in magnitude, pushing softmax into extremely peaked regions with tiny gradients. Scaling stabilizes training."
  },
  {
    id: "i03", level: "Intermediate", topic: "Attention",
    q: "What is the purpose of a causal mask in a decoder?",
    options: [
      "It prevents a token from attending to future tokens",
      "It hides the prompt from the model",
      "It removes padding tokens from the vocabulary",
      "It doubles the number of attention heads"
    ],
    answer: 0,
    why: "During autoregressive training the model must predict the next token without seeing it. The mask sets future positions to −∞ before softmax."
  },
  {
    id: "i04", level: "Intermediate", topic: "Attention",
    q: "Why use multiple attention heads?",
    options: [
      "To increase the context window automatically",
      "To let the model learn several relationship types in parallel subspaces",
      "To avoid using softmax",
      "To reduce the number of parameters to zero"
    ],
    answer: 1,
    why: "Each head has its own projections, so different heads can specialize (for example syntax, coreference, or local patterns). Their outputs are concatenated and projected."
  },
  {
    id: "i05", level: "Intermediate", topic: "Fine-tuning",
    q: "What does LoRA train?",
    options: [
      "The entire base model from scratch",
      "Small low-rank adapter matrices while the base weights stay frozen",
      "Only the tokenizer vocabulary",
      "A separate retrieval database"
    ],
    answer: 1,
    why: "LoRA freezes the pretrained weights and learns low-rank updates. This cuts trainable parameters and optimizer memory, and adapters can be swapped at inference time."
  },
  {
    id: "i06", level: "Intermediate", topic: "RAG vs fine-tuning",
    q: "When is RAG usually a better fit than fine-tuning?",
    options: [
      "When knowledge changes often and answers must cite sources",
      "When you need to change the model's writing style permanently",
      "When you want to teach a new reasoning skill with thousands of examples",
      "When you have no documents at all"
    ],
    answer: 0,
    why: "RAG excels when facts change, are private, or need citations. Fine-tuning is better for behavior, format, tone, and skills that must live in the weights."
  },
  {
    id: "i07", level: "Intermediate", topic: "Decoding",
    q: "How does top-p (nucleus) sampling choose tokens?",
    options: [
      "It keeps the k most likely tokens",
      "It keeps the smallest set of tokens whose cumulative probability reaches p",
      "It always picks the single most likely token",
      "It picks tokens uniformly at random"
    ],
    answer: 1,
    why: "Top-p sorts tokens by probability and keeps the shortest prefix whose cumulative mass is at least p. The candidate set adapts to how peaked the distribution is."
  },
  {
    id: "i08", level: "Intermediate", topic: "Quantization",
    q: "What is the main trade-off of 4-bit quantization?",
    options: [
      "Much lower memory use and faster inference, with some quality loss",
      "Higher accuracy with no cost",
      "A larger model file",
      "It removes the need for a GPU entirely"
    ],
    answer: 0,
    why: "Lower-precision weights shrink memory and can speed inference, but rounding introduces error. The quality impact depends on the method, calibration data, and task."
  },
  {
    id: "i09", level: "Intermediate", topic: "Embeddings",
    q: "What does cosine similarity measure between two embeddings?",
    options: [
      "The difference in their lengths",
      "The angle between them, ignoring magnitude",
      "The number of shared tokens",
      "Their Euclidean distance exactly"
    ],
    answer: 1,
    why: "Cosine similarity is the dot product divided by both norms. It ranges from −1 to 1 and focuses on direction, which often correlates with semantic similarity."
  },
  {
    id: "i10", level: "Intermediate", topic: "Tokenization",
    q: "In Byte-Pair Encoding, what does each merge step do?",
    options: [
      "Merges the most frequent adjacent pair of symbols into a new symbol",
      "Deletes the least frequent word",
      "Splits every word into characters",
      "Replaces all punctuation with spaces"
    ],
    answer: 0,
    why: "BPE starts from characters or bytes and repeatedly merges the most frequent adjacent pair. Frequent strings become single tokens, giving a compact subword vocabulary."
  },

  {
    id: "a01", level: "Advanced", topic: "Inference",
    q: "What does the KV cache store during autoregressive generation?",
    options: [
      "The optimizer state for training",
      "Past key and value tensors so they are not recomputed for every new token",
      "The tokenizer vocabulary",
      "A copy of the retrieved documents"
    ],
    answer: 1,
    why: "Keys and values for previous tokens do not change, so caching them avoids recomputation. The cost is memory that grows with sequence length and batch size."
  },
  {
    id: "a02", level: "Advanced", topic: "Inference",
    q: "How does speculative decoding speed up generation?",
    options: [
      "It skips the softmax layer",
      "A small draft model proposes tokens and the target model verifies them in parallel",
      "It lowers the context window",
      "It trains the model while it answers"
    ],
    answer: 1,
    why: "The draft model cheaply proposes several tokens. The target model scores them in one forward pass and accepts the longest correct prefix, preserving the target distribution when implemented correctly."
  },
  {
    id: "a03", level: "Advanced", topic: "Alignment",
    q: "What is the key idea of Direct Preference Optimization (DPO)?",
    options: [
      "Train a separate reward model and run PPO",
      "Optimize the policy directly on preference pairs without a separate reward model or RL loop",
      "Fine-tune only the tokenizer",
      "Use reinforcement learning without any data"
    ],
    answer: 1,
    why: "DPO reparameterizes the preference objective so the language model itself is optimized on chosen/rejected pairs. It is simpler than the reward-model-plus-PPO pipeline."
  },
  {
    id: "a04", level: "Advanced", topic: "Alignment",
    q: "What is the usual order of the classic RLHF pipeline?",
    options: [
      "PPO → reward model → supervised fine-tuning",
      "Supervised fine-tuning → reward model → PPO optimization",
      "Reward model → tokenization → pretraining",
      "DPO → pretraining → retrieval"
    ],
    answer: 1,
    why: "First supervised fine-tuning teaches instruction following, then human preferences train a reward model, then PPO optimizes the policy against that reward with a KL constraint."
  },
  {
    id: "a05", level: "Advanced", topic: "Inference",
    q: "What makes FlashAttention faster?",
    options: [
      "It approximates attention with a smaller matrix",
      "It is IO-aware: tiling keeps attention blocks in fast memory and reduces memory traffic",
      "It removes causal masking",
      "It runs only on CPUs"
    ],
    answer: 1,
    why: "FlashAttention computes exact attention with tiling and online softmax, avoiding materializing the full attention matrix in high-bandwidth memory. The win is memory traffic, not a mathematical shortcut."
  },
  {
    id: "a06", level: "Advanced", topic: "RAG evaluation",
    q: "In RAG evaluation, what does faithfulness measure?",
    options: [
      "How fluent the answer sounds",
      "Whether the answer is supported by the retrieved context",
      "How many documents were indexed",
      "The size of the embedding model"
    ],
    answer: 1,
    why: "Faithfulness checks that claims in the answer are grounded in the provided context. It is distinct from answer relevance and from retrieval recall."
  },
  {
    id: "a07", level: "Advanced", topic: "RAG",
    q: "What is the core trade-off when choosing chunk size for RAG?",
    options: [
      "Smaller chunks lose surrounding context; larger chunks can dilute retrieval precision",
      "Chunk size only affects storage cost",
      "Larger chunks always improve every metric",
      "Chunk size has no effect on retrieval"
    ],
    answer: 0,
    why: "Small chunks retrieve sharply but may omit context; large chunks preserve context but mix topics and make embeddings less precise. Overlap and reranking are common mitigations."
  },
  {
    id: "a08", level: "Advanced", topic: "Evaluation",
    q: "Which bias is a known risk when using an LLM as a judge?",
    options: [
      "It cannot read text",
      "Position and verbosity bias, plus preference for its own outputs",
      "It always outputs random scores",
      "It refuses to compare two answers"
    ],
    answer: 1,
    why: "Judges can favor earlier answers, longer answers, or text from the same model family. Randomize order, control length, calibrate against humans, and report agreement."
  },
  {
    id: "a09", level: "Advanced", topic: "Agents",
    q: "What characterizes the ReAct agent pattern?",
    options: [
      "Interleaving reasoning traces with tool actions and observations",
      "Training a model with reinforcement learning only",
      "Retrieving documents but never calling tools",
      "Running a single forward pass with no loop"
    ],
    answer: 0,
    why: "ReAct alternates Thought → Action → Observation until the task is solved. The loop lets the model gather evidence and revise its plan instead of answering in one shot."
  },
  {
    id: "a10", level: "Advanced", topic: "Safety",
    q: "Which combination best reduces hallucinations in a production assistant?",
    options: [
      "Higher temperature and longer answers",
      "Grounding in retrieved sources, requiring citations, evaluating groundedness, and allowing abstention",
      "Removing the system prompt",
      "Using a larger context window only"
    ],
    answer: 1,
    why: "Retrieval supplies evidence, citations make claims checkable, groundedness evaluations catch unsupported answers, and abstention prevents confident guessing when evidence is missing."
  }
];
