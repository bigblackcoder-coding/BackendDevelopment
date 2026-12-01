# Experiment 15B: Django Multi-App and uv

## Aim
Explore a multi-app Django project, task management, a student API integration, and Python environment management with uv.

## Requirements
- Python version supported by the selected project (the uv project currently requires Python 3.14 or later)
- `uv` for the college API project, or Python and pip for the Django todo project
- Terminal, code editor, and modern web browser
- Internet access if using student API features that call an external service

## Steps to Perform
1. Choose either `django todo app/` or `uv exp/college/`; they are separate Django projects.
2. Start the selected project and open its local URL in a browser.
3. In the todo project, add, view, and remove tasks to inspect persistence and app routing.
4. In the college project, inspect the `students` app and exercise its API-backed view where configured.
5. Review each project's settings, URL configuration, views, models, templates, and migrations.
6. Stop the development server with `Ctrl+C`.

## How to Run: Django To-Do Project
```bash
cd "lab/Exp15B/django todo app"
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install django
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

## How to Run: uv College Project
```bash
cd "lab/Exp15B/uv exp/college"
uv sync
uv run python manage.py migrate
uv run python manage.py runserver
```

Open `http://127.0.0.1:8000/`. The project may require additional environment configuration for external student API requests.
