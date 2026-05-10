# AI-Based Text Summarization Platform

# Project Overview

The AI-Based Text Summarization Platform is a web application that generates concise summaries from long text and PDF documents using Artificial Intelligence and Natural Language Processing (NLP).

Users can:

* Enter text manually
* Upload PDF documents
* Generate AI-based summaries instantly

The project uses React.js for frontend development, FastAPI for backend API development, and HuggingFace Transformer models for summarization.

---

# Features

* Text summarization
* PDF upload and summarization
* AI-powered summary generation
* FastAPI backend integration
* React.js frontend UI
* Responsive design using Tailwind CSS

---

# Technologies Used

# Frontend

* React.js
* Tailwind CSS
* HTML
* CSS
* JavaScript

## Backend

* Python
* FastAPI
* Uvicorn

# AI & NLP

* HuggingFace Transformers
* Facebook BART Large CNN Model

## Additional Libraries

* PyPDF2

---

# Project Structure

```text
AI-Text-Summarizer
│
├── frontend
├── backend
└── README.md
```

---

# Installation Steps

# Step 1: Clone Repository

```bash
git clone https://github.com/MounikaV866/AI-Text-Summarizer.git
```

---

# Step 2: Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

# Step 3: Backend Setup

```bash
cd backend
py -3.11 -m pip install fastapi uvicorn transformers torch sentencepiece PyPDF2
```

Run backend server:

```bash
py -3.11 -m uvicorn main:app --reload
```

Backend runs on:

```text
http://127.0.0.1:8000
```

---

# Working Procedure

1. User enters text or uploads a PDF file.
2. Frontend sends request to backend.
3. Backend processes the content.
4. HuggingFace AI model generates summary.
5. Summary is displayed on frontend.

---

# AI Model Used

```python
summarizer = pipeline(
    "summarization",
    model="facebook/bart-large-cnn"
)
```

---

# Output

The system generates meaningful summarized content from:

* Long text paragraphs
* Uploaded PDF documents

---

# Future Scope

* Multi-language summarization
* Voice-based summarization
* Export summary as PDF
* Chat with document
* User authentication


