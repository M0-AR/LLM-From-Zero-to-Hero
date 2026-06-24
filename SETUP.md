# Environment Setup

This guide walks you through setting up your local environment for the
LLM-From-Zero-to-Hero curriculum. Designed for absolute beginners.

## Step 1: Install Python

**Check if you have Python:**

```bash
python3 --version
# or
python --version
```

If you see `Python 3.10` or higher, you're good. If not:

- **Windows**: Download from [python.org](https://www.python.org/downloads/) —
  check "Add Python to PATH" during installation
- **macOS**: `brew install python@3.11`
- **Linux**: `sudo apt install python3.11 python3.11-venv`

## Step 2: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/LLM-From-Zero-to-Hero
cd LLM-From-Zero-to-Hero
```

## Step 3: Create a Virtual Environment

A virtual environment keeps dependencies isolated per project.

```bash
# Create the environment
python3 -m venv venv

# Activate it
source venv/bin/activate        # macOS/Linux
# venv\Scripts\activate         # Windows Command Prompt
# venv\Scripts\Activate.ps1     # Windows PowerShell
```

When activated, your terminal shows `(venv)` at the prompt.

## Step 4: Install Dependencies

```bash
pip install --upgrade pip
pip install jupyter matplotlib numpy pandas scikit-learn
```

Each notebook may have additional requirements listed in its first cell.

## Step 5: Launch Jupyter

```bash
jupyter notebook
```

This opens your browser. Navigate to `00-foundations/` to start.

## Step 6: Verify Installation

Run this in a Python cell to confirm everything works:

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
print("All imports successful!")
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `python3` not found | Try `python` instead |
| `pip` not found | `python3 -m pip install --upgrade pip` |
| `venv` module missing | `sudo apt install python3.11-venv` (Linux) |
| Notebook won't open | Did you `source venv/bin/activate` first? |
| GPU not detected | You can run all notebooks on CPU — GPU is optional |

## GPU Setup (Optional)

For fine-tuning notebooks in Part 02, a GPU accelerates training
dramatically. You can use:

- **Google Colab** (free GPU) — all notebooks have a Colab link
- **Your own NVIDIA GPU** with CUDA installed
- **Apple Silicon** (M1/M2/M3) — `pip install torch --index-url
  https://download.pytorch.org/whl/mps`
