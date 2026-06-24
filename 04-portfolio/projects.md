# Portfolio Projects

Complete these projects to demonstrate your LLM skills to employers.
Each project builds on the previous one.

## Prerequisites

- Completed Parts 00–03 of this roadmap
- A GitHub account
- (Optional) A free Hugging Face account

---

## Project 1: Custom Chatbot

**Difficulty**: Beginner  
**Time**: 1–2 weeks  
**Goal**: Fine-tune a small language model on your own dataset and deploy it.

### Milestones

1. **Collect data**: Gather 100+ question-answer pairs about a topic you know well
2. **Format data**: Convert to JSONL with `{"prompt": "...", "completion": "..."}` format
3. **Fine-tune**: Use the fine-tuning notebook from Part 02 with your data
4. **Evaluate**: Test your model on 20 unseen questions
5. **Deploy**: Use the FastAPI template from `03-production/03_06_deployment/`
6. **Demo**: Create a simple Gradio or Streamlit UI

### Deliverables

- GitHub repo with fine-tuning script + trained model (LoRA adapter)
- README.md explaining your dataset and results
- Live demo link (Hugging Face Spaces or similar)

---

## Project 2: RAG System

**Difficulty**: Intermediate  
**Time**: 2–3 weeks  
**Goal**: Build a retrieval-augmented generation system for a real knowledge base.

### Milestones

1. **Choose a domain**: Company docs, research papers, personal notes, or public dataset
2. **Ingest**: Process 100+ documents (PDF, Markdown, or text)
3. **Chunk**: Split documents into optimal-sized chunks (256–512 tokens)
4. **Index**: Generate embeddings and build a FAISS index
5. **Query**: Build the RAG pipeline from `03-production/rag_pipeline.ipynb`
6. **Evaluate**: Test with 30+ questions; measure retrieval precision
7. **Optimize**: Try different chunk sizes and top-k values

### Deliverables

- GitHub repo with full RAG pipeline code
- Evaluation results (precision/recall table)
- Demo showing queries and retrieved documents

---

## Project 3: Multi-Agent System

**Difficulty**: Advanced  
**Time**: 3–4 weeks  
**Goal**: Build a multi-agent system where agents collaborate on complex tasks.

### Milestones

1. **Design**: Define 3+ agent roles (researcher, writer, editor, calculator, etc.)
2. **Tools**: Each agent gets specialized tools (web search, code execution, etc.)
3. **Orchestration**: Use LangGraph or CrewAI for agent coordination
4. **Task**: Solve a complex multi-step problem (e.g., "Research topic X, write a
   summary, and generate a quiz")
5. **State management**: Handle agent memory and conversation history
6. **Error handling**: Graceful recovery from tool failures

### Deliverables

- GitHub repo with multi-agent framework code
- Example task with full agent trace output
- Discussion of failure modes and mitigation strategies

---

## Project 4: Production LLM Application

**Difficulty**: Advanced  
**Time**: 4–6 weeks  
**Goal**: Build and deploy a production-ready LLM application.

### Milestones

1. **Plan**: Define requirements, choose stack, design architecture
2. **Implement**: Build the core LLM feature (chatbot, RAG, agent, etc.)
3. **Observability**: Add logging, monitoring, and tracing (OpenTelemetry)
4. **Testing**: Write unit tests, integration tests, and eval suite
5. **Security**: Add input validation, rate limiting, PII redaction
6. **CI/CD**: Set up GitHub Actions, Docker, and deployment pipeline
7. **Deploy**: Deploy to cloud (Render, Hugging Face Spaces, or AWS/GCP)
8. **Monitor**: Set up dashboards for latency, errors, and cost

### Deliverables

- Production-grade GitHub repo with CI/CD
- Docker image
- Live API endpoint
- Monitoring dashboard
- Post-mortem: what broke and how you fixed it

---

## Tips for Success

- **Start small**: Complete Project 1 before attempting Project 4
- **Document everything**: Each project is a portfolio piece
- **Blog about it**: Write a short post explaining your approach
- **Show trade-offs**: Explain why you chose one approach over another
- **Measure**: Always include evaluation results and benchmarks
