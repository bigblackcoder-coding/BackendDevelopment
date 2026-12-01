# FastAPI Docker Lab

## Aim
Run a small FastAPI service in a Docker container and explore its JSON endpoints and interactive API documentation.

## Requirements
- Docker Desktop or Docker Engine
- Python 3.11+ and pip (for running without Docker)
- Terminal and modern web browser

## Steps to Perform
1. Build the Docker image and start the container, or install the Python requirements and run Uvicorn locally.
2. Open the root endpoint and inspect its JSON response.
3. Visit `/about` and `/hello/Garvit` to test the other routes.
4. Open `/docs` to try each endpoint through FastAPI's interactive Swagger UI.
5. Stop the local server with `Ctrl+C`, or stop the container with `docker stop fastapi-lab`.

## How to Run with Docker
From the repository root:

```bash
cd "lab/FastAPI Docker Lab"
docker build -t fastapi-lab .
docker run --rm -p 8000:8000 --name fastapi-lab fastapi-lab
```

Open `http://localhost:8000/` or `http://localhost:8000/docs`.

## How to Run without Docker
```bash
cd "lab/FastAPI Docker Lab"
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn main:app --reload
```

Open `http://127.0.0.1:8000/` or `http://127.0.0.1:8000/docs`.
