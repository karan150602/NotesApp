// 1. Grab inputs + button + notes div
const titleInput = document.getElementById("title");
const textInput = document.getElementById("content");
const addBtn = document.getElementById("addBtn");
const notesDiv = document.getElementById("notes");

// 2. Get notes from localStorage (if empty → [])
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

// 3. Render notes on screen
function renderNotes() {
  notesDiv.innerHTML = "";
  notes.forEach((note, index) => {
    let noteDiv = document.createElement("div");
    noteDiv.className = "note";
    noteDiv.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.text}</p>
      <button onclick="deleteNote(${index})" class="delete-btn">Delete</button>
      <button onclick="editNote(${index})" class="delete-btn">Edit</button>
    `;
    notesDiv.appendChild(noteDiv);
  });
}

// 4. Add note when button clicked
addBtn.addEventListener("click", () => {
  if (titleInput.title.trim() === "" && textInput.text.trim() === "") return;

  if (editIndex === null) {
    let note = {
      title: titleInput.value,
      text: textInput.value,
    };
    notes.push(note);
  } else {
    notes[editIndex].title = titleInput.value;
    notes[editIndex].text = textInput.value;
    editIndex = null;
    addBtn.innerText = "Add Note";
  }

  localStorage.setItem("notes", JSON.stringify(notes));
  titleInput.value = "";
  textInput.value = "";
  renderNotes();
});

// 5. Delete node when button clicked
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

// 6. Show notes when page loads
renderNotes();

function editNoote(index) {
  notes[index] = {
    title: titleInput.value,
    content: textInput.value,
  };

  localStorage.setItem("notes", JSON.stringify(notes));
  titleInput.value = "";
  textInput.value = "";
  renderNotes();
}

function editNote(index) {
  editIndex = index;
  titleInput.value = notes[index].title;
  textInput.value = notes[index].text;
  addBtn.innerText = "Update Note";
}
