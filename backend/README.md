# Neuron Chat - Backend

This is the backend service for Neuron Chat, a modern AI chat application with agentic capabilities.

## Tech Stack
-   **Framework**: FastAPI
-   **Database**: SQLAlchemy (MySQL/SQLite)
-   **AI Logic**: LangGraph + LangChain
-   **Vector Store**: ChromaDB (Semantic Memory)

## Setup

### 1. Environment
Create a virtual environment and install dependencies:
```bash
python -m venv env
source env/bin/activate
pip install -r requirements.txt
```

### 2. Configuration
Copy the example environment file and configure your credentials:
```bash
cp .env.example .env
```
Edit `.env` to set your `DATABASE_URL` and `SECRET_KEY`.

### 3. Running the Server
```bash
uvicorn main:app --reload --port 8000
```
The API will be available at `http://localhost:8000`.

## Features
-   **Smart Routing**: Automatically routes queries to OpenAI (Chat), Perplexity (Research), or DALL-E (Images).
-   **Context Awareness**: Remembers conversation history for refined image generation.
-   **Robust Error Handling**: Auto-fallbacks if a model provider is down.
