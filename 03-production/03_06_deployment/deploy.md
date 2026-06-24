# Deployment Guide

## Local

```bash
pip install -r requirements.txt
python app.py
# -> http://localhost:8000
# -> http://localhost:8000/docs (Swagger UI)
```

## Docker

```bash
docker build -t llm-api .
docker run -p 8000:8000 llm-api
```

## Cloud (examples)

**Render:**
1. Push to GitHub
2. Create a new Web Service on Render
3. Set start command: `uvicorn app:app --host 0.0.0.0 --port 8000`

**Hugging Face Spaces:**
1. Create a new Space (Docker SDG)
2. Push this directory
3. Space auto-builds and deploys

**AWS ECS / GCP Cloud Run:**
- Build Docker image and push to ECR/GCR
- Deploy with 1+ GB RAM for small models
