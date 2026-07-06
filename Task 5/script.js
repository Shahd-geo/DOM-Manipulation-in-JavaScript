// Store all notes in an array.
let notes = [];

// Select the form and display elements.
const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const notesContainer = document.getElementById("notesContainer");
const counterDisplay = document.getElementById("counterDisplay");

// Add a new note to the array and save it.
function addNote() {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title) {
    alert("Please enter a note title.");
    return;
  }

  const newNote = {
    id: Date.now(),
    title,
    content,
  };

  notes.push(newNote);
  saveNotes();
  renderNotes();
  titleInput.value = "";
  contentInput.value = "";
}

// Remove a note by its id.
function deleteNote(noteId) {
  notes = notes.filter((note) => note.id !== Number(noteId));
  saveNotes();
  renderNotes();
}

// Render the notes to the page.
function renderNotes(filteredNotes = notes) {
  notesContainer.innerHTML = "";

  filteredNotes.forEach((note) => {
    const noteCard = document.createElement("div");
    noteCard.className = "note-card";
    noteCard.dataset.noteId = note.id;

    const title = document.createElement("h3");
    title.textContent = note.title;

    const content = document.createElement("p");
    content.textContent = note.content;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    noteCard.appendChild(title);
    noteCard.appendChild(content);
    noteCard.appendChild(deleteBtn);
    notesContainer.appendChild(noteCard);
  });

  updateCounter(filteredNotes.length);
}

// Save the current notes array to localStorage.
function saveNotes() {
  localStorage.setItem("notesData", JSON.stringify(notes));
}

// Load notes from localStorage.
function loadNotes() {
  const savedNotes = localStorage.getItem("notesData");

  if (savedNotes) {
    notes = JSON.parse(savedNotes);
  } else {
    notes = [];
  }

  renderNotes();
}

// Search notes in real time.
function searchNotes(query) {
  const searchTerm = query.toLowerCase().trim();

  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(searchTerm) ||
      note.content.toLowerCase().includes(searchTerm)
    );
  });

  renderNotes(filteredNotes);
}

// Update the note counter display.
function updateCounter(total) {
  counterDisplay.textContent = `Total notes: ${total}`;
}

// Handle delete button clicks using event delegation.
notesContainer.addEventListener("click", (event) => {
  const clickedButton = event.target.closest(".delete-btn");

  if (!clickedButton) return;

  const noteCard = clickedButton.closest(".note-card");
  if (!noteCard) return;

  const noteId = noteCard.dataset.noteId;
  deleteNote(noteId);
});

// Event listeners for adding and searching notes.
addBtn.addEventListener("click", addNote);
searchInput.addEventListener("input", (event) => {
  searchNotes(event.target.value);
});

// Load saved notes when the page opens.
loadNotes();
