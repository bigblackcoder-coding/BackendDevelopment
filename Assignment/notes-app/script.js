const noteInput = document.getElementById("noteInput");
const categoryInput = document.getElementById("categoryInput");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const noteCount = document.getElementById("noteCount");
const message = document.getElementById("message");
const importInput = document.getElementById("importInput");

const readNotes = () => {
    try {
        const saved = JSON.parse(localStorage.getItem("notes") || "[]");
        return Array.isArray(saved) ? saved.filter((note) => note && typeof note.text === "string") : [];
    } catch {
        return [];
    }
};

let notes = readNotes().map((note) => ({
    id: note.id ?? `${Date.now()}-${Math.random()}`,
    text: note.text,
    category: typeof note.category === "string" && note.category.trim() ? note.category.trim() : "General",
    completed: Boolean(note.completed),
    createdAt: note.createdAt || new Date().toLocaleString(),
    updatedAt: note.updatedAt || note.createdAt || new Date().toLocaleString()
}));
let draggedId = null;
let messageTimer;

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function showMessage(text) {
    message.textContent = text;
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => { message.textContent = ""; }, 3500);
}

function makeButton(label, className, action, note) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.addEventListener("click", () => action(note));
    return button;
}

function displayNotes() {
    notesContainer.replaceChildren();
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filter = statusFilter.value;
    const visible = notes.filter((note) => {
        const matchesQuery = `${note.text} ${note.category}`.toLocaleLowerCase().includes(query);
        const matchesStatus = filter === "all" || (filter === "completed" ? note.completed : !note.completed);
        return matchesQuery && matchesStatus;
    });

    noteCount.textContent = `${notes.length}`;
    if (visible.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = notes.length ? "No notes match this view." : "No notes yet. Add your first thought above.";
        notesContainer.append(empty);
        return;
    }

    visible.forEach((note) => {
        const card = document.createElement("article");
        card.className = `note${note.completed ? " completed" : ""}`;
        card.draggable = true;
        card.dataset.id = String(note.id);
        card.addEventListener("dragstart", (event) => {
            draggedId = String(note.id);
            card.classList.add("dragging");
            event.dataTransfer.effectAllowed = "move";
        });
        card.addEventListener("dragend", () => {
            draggedId = null;
            card.classList.remove("dragging");
            notesContainer.querySelectorAll(".drag-over").forEach((item) => item.classList.remove("drag-over"));
        });
        card.addEventListener("dragover", (event) => {
            event.preventDefault();
            if (String(note.id) !== draggedId) card.classList.add("drag-over");
        });
        card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
        card.addEventListener("drop", (event) => {
            event.preventDefault();
            card.classList.remove("drag-over");
            reorderNotes(draggedId, String(note.id));
        });

        const top = document.createElement("div");
        top.className = "note-top";
        const category = document.createElement("span");
        category.className = "category";
        category.textContent = note.category;
        top.append(category);

        const text = document.createElement("p");
        text.className = "note-text";
        text.textContent = note.text;

        const dates = document.createElement("p");
        dates.className = "note-date";
        dates.textContent = `Created ${note.createdAt}${note.updatedAt !== note.createdAt ? ` · Updated ${note.updatedAt}` : ""}`;

        const actions = document.createElement("div");
        actions.className = "note-actions";
        actions.append(
            makeButton(note.completed ? "Reopen" : "Complete", "text-button", toggleComplete, note),
            makeButton("Edit", "text-button", editNote, note),
            makeButton("Delete", "text-button delete-button", deleteNote, note)
        );
        card.append(top, text, dates, actions);
        notesContainer.append(card);
    });
}

function addNote() {
    const text = noteInput.value.trim();
    if (!text) {
        showMessage("Write something before adding a note.");
        noteInput.focus();
        return;
    }
    const now = new Date().toLocaleString();
    notes.unshift({
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        text,
        category: categoryInput.value.trim() || "General",
        completed: false,
        createdAt: now,
        updatedAt: now
    });
    noteInput.value = "";
    categoryInput.value = "";
    saveNotes();
    displayNotes();
}

function editNote(note) {
    const text = prompt("Edit your note:", note.text);
    if (text === null) return;
    if (!text.trim()) return showMessage("A note cannot be empty.");
    const category = prompt("Edit category:", note.category);
    if (category === null) return;
    note.text = text.trim();
    note.category = category.trim() || "General";
    note.updatedAt = new Date().toLocaleString();
    saveNotes();
    displayNotes();
}

function deleteNote(note) {
    if (!confirm("Delete this note?")) return;
    notes = notes.filter((item) => item.id !== note.id);
    saveNotes();
    displayNotes();
}

function toggleComplete(note) {
    note.completed = !note.completed;
    note.updatedAt = new Date().toLocaleString();
    saveNotes();
    displayNotes();
}

function reorderNotes(fromId, toId) {
    if (!fromId || fromId === toId) return;
    const from = notes.findIndex((note) => String(note.id) === fromId);
    const to = notes.findIndex((note) => String(note.id) === toId);
    if (from < 0 || to < 0) return;
    const [moved] = notes.splice(from, 1);
    notes.splice(to, 0, moved);
    saveNotes();
    displayNotes();
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    document.getElementById("themeBtn").textContent = theme === "dark" ? "Light mode" : "Dark mode";
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#15181d" : "#f5f6f8";
}

document.getElementById("addNoteBtn").addEventListener("click", addNote);
noteInput.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") addNote();
});
searchInput.addEventListener("input", displayNotes);
statusFilter.addEventListener("change", displayNotes);
document.getElementById("themeBtn").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
document.getElementById("exportBtn").addEventListener("click", () => {
    const file = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "notes.json";
    link.click();
    URL.revokeObjectURL(url);
    showMessage("Notes exported.");
});
document.getElementById("importBtn").addEventListener("click", () => importInput.click());
importInput.addEventListener("change", async () => {
    const [file] = importInput.files;
    if (!file) return;
    try {
        const imported = JSON.parse(await file.text());
        if (!Array.isArray(imported)) throw new Error("Expected a list of notes.");
        const now = new Date().toLocaleString();
        const valid = imported.filter((note) => note && typeof note.text === "string" && note.text.trim());
        notes = valid.map((note) => ({
            id: note.id ?? `${Date.now()}-${Math.random()}`,
            text: note.text.trim(),
            category: typeof note.category === "string" && note.category.trim() ? note.category.trim() : "General",
            completed: Boolean(note.completed),
            createdAt: note.createdAt || now,
            updatedAt: note.updatedAt || note.createdAt || now
        }));
        saveNotes();
        displayNotes();
        showMessage(`${notes.length} notes imported.`);
    } catch {
        showMessage("Could not import that JSON file.");
    } finally {
        importInput.value = "";
    }
});

const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme === "dark" ? "dark" : "light");
saveNotes();
displayNotes();
