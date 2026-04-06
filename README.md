# SimpleBot

A simple chatbot with predefined Q&A. Not AI-powered — users click question buttons and get predefined answers.

## Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd ..
cd frontend
npm install
cd ..
```

## Run

```bash
./start.sh
```

## Customize

Edit `backend/qa_data.json` to add or change questions and answers.
