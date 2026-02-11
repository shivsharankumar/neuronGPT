# Neuron Chat

Neuron Chat is a modern AI chat application with agentic capabilities, featuring a React frontend and a FastAPI backend.

## Project Structure

-   **app/**: React + Vite frontend application.
-   **backend/**: FastAPI backend service with LangGraph agents.

## Quick Start

### Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Set up a virtual environment and install dependencies:
    ```bash
    python -m venv env
    source env/bin/activate  # On Windows: env\Scripts\activate
    pip install -r requirements.txt
    ```
3.  Configure environment variables:
    ```bash
    cp .env.example .env
    # Edit .env with your API keys and database credentials
    ```
4.  Run the server:
    ```bash
    uvicorn main:app --reload
    ```

### Frontend

1.  Navigate to the `app` directory:
    ```bash
    cd app
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```

## Features

-   **Smart Routing**: Intelligently routes queries to the best AI model (OpenAI, Perplexity, DALL-E).
-   **Agentic Workflow**: Uses LangGraph for complex task orchestration.
-   **Modern UI**: Built with React and TailwindCSS for a sleek user experience.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
