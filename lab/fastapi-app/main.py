from fastapi import FastAPI

app = FastAPI(
    title="FastAPI Lab App",
    description="Simple FastAPI application for Docker and GitHub Actions Lab",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "FastAPI application is running successfully!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/students/{student_id}")
def get_student(student_id: int):
    return {
        "student_id": student_id,
        "message": f"Student {student_id} details fetched successfully"
    }