# LLM Deployment Guide

## Options
1. **FastAPI + Docker**: Standard REST API
2. **vLLM**: High-throughput inference server
3. **TGI (Text Generation Inference)**: HuggingFace's optimized server
4. **Ollama**: Local-first, easy setup
5. **Serverless (AWS Lambda / Modal)**: Scale to zero

## Recommended Stack
- **API**: FastAPI + Pydantic
- **Serving**: vLLM or TGI
- **Container**: Docker + docker-compose
- **Monitoring**: Prometheus + Grafana
- **Orchestration**: Kubernetes (for scale)
