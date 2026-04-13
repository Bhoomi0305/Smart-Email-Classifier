from fastapi import FastAPI
from pydantic import BaseModel
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

app = FastAPI()

class EmailInput(BaseModel):
    text: str

# Load BERT Model (Placeholder for fine-tuned weights)
MODEL_NAME = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME, num_labels=4)

LABELS = ["Spam", "Important", "Work", "Personal"]

@app.post("/classify")
async def classify_email(email: EmailInput):
    inputs = tokenizer(email.text, return_tensors="pt", truncation=True, padding=True)
    outputs = model(**inputs)
    probs = torch.nn.functional.softmax(outputs.logits, dim=-1)
    conf, idx = torch.max(probs, dim=1)
    
    return {
        "category": LABELS[idx.item()],
        "confidence": float(conf.item())
    }

@app.post("/generate-reply")
async def generate_reply(email: EmailInput):
    # Logic for LLM Response generation
    return {"reply": "Thank you for your email. I will get back to you shortly."}