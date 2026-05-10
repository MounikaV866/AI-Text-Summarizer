from fastapi import UploadFile, File
import PyPDF2
import io
from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from transformers import pipeline
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Better abstractive summarization model

summarizer = pipeline(
    "summarization",
    model="facebook/bart-large-cnn"
)

class TextRequest(BaseModel):
    text: str

@app.get("/")
def home():
    return {"message": "Backend running"}

@app.post("/summarize")
def summarize_text(request: TextRequest):

    result = summarizer(
    request.text,
    max_length=40,
    min_length=12,
    do_sample=True,
    temperature=1.0,
    truncation=True
)

    summary = result[0]["summary_text"]

    return {
        "summary": summary
    }
@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):

    pdf_reader = PyPDF2.PdfReader(io.BytesIO(await file.read()))

    text = ""

    for page in pdf_reader.pages:
        extracted = page.extract_text()

        if extracted:
            text += extracted

    result = summarizer(
        text,
        max_length=40,
        min_length=12,
        do_sample=False,
        truncation=True
    )

    summary = result[0]["summary_text"]

    return {
        "summary": summary
    }