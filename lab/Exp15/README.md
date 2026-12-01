# Experiment 15: Django To-Do Application

## Aim
Build a task manager with Django, SQLite, templates, and ORM-backed create, read, update, and delete operations.

## Requirements
- Python 3.10 or later
- Django (install with `python -m pip install django`)
- Terminal and code editor
- Modern web browser

## Steps to Perform
1. Start the development server and open the task list page.
2. Add a task and confirm it appears in the list.
3. Mark a task complete or use the available edit/delete controls.
4. Refresh the page and confirm tasks persist in the SQLite database.
5. Review `todo/models.py`, `todo/views.py`, URL configuration, and templates to trace the request flow.
6. Stop the server with `Ctrl+C`.

## How to Run
From the repository root:

```bash
cd lab/Exp15/django_todo_app
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install django
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/` in your browser. If the app has no migrations to apply, the migrate command is safe to run again.

## Project Location
The Django project is in [`django_todo_app/`](./django_todo_app/).
