# Assignment 1 — Notes App

A small browser based notes app built with HTML, CSS, and JavaScript. Notes are saved in the browser, so the project does not need a server or a database.

## Requirements

- A modern web browser with JavaScript enabled
- No package installation, build tools, or server required

## Features

- Add, view, edit, complete, reopen, and delete notes
- Add a category to each note (uses **General** when left blank)
- Search note text and categories, and filter by status
- Save notes and the selected light/dark theme in `localStorage`
- Reorder notes by dragging their cards
- Import and export notes as JSON
- Responsive layout for desktop and mobile screens

## Project files

```text
notes-app/
├── index.html   # Page structure and controls
├── style.css    # Layout, responsive styles, and themes
├── script.js    # Note actions, filtering, storage, and JSON transfer
└── README.md    # Requirements, steps, and run instructions
```

## Steps to use the app

1. Open the app in a browser (steps below).
2. Enter note text and optionally enter a category.
3. Select **Add note**. The note appears in the collection and is saved automatically.
4. Use **Search notes** or the status menu to find notes.
5. Use **Complete**, **Reopen**, **Edit**, or **Delete** on a note as needed. Deleting asks for confirmation.
6. Drag a note card to change its order.
7. Use **Export JSON** to download a backup, or **Import JSON** to replace the current collection with a saved JSON list.
8. Use the theme button in the header to switch between light and dark mode.

## How to run

1. Download or clone this repository.
2. Open the `Assignment/notes-app` folder.
3. Double-click `index.html` (or open that file in your web browser).

The app runs locally in the browser. Notes and theme settings are stored in that browser's `localStorage`; clearing browser site data removes them.

## Storage format

Each note is saved with an ID, text, category, completion status, and creation/update timestamps. The app uses the `notes` and `theme` keys in `localStorage`. Import expects a JSON array of note objects.
