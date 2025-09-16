import { useState } from "react";
import NoteForm from "./components/NoteForm";
import Note from "./components/Note";

function App() {
  const [notes, setNotes] = useState([]);

  function addNote(text) {
    const newNote = {
      id: Date.now(),
      text: text,
      timestamp: new Date().toLocaleString(), // ✅ Add date & time
    };
    setNotes([newNote, ...notes]);
  }

  function deleteNote(id) {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  }

  return (
    <div>
      <h1>Notes Manager</h1>
      <NoteForm onAddNote={addNote} />
      {notes.length === 0 && <p>No notes available.</p>}
      <div>
        {notes.map((note) => (
          <Note key={note.id} note={note} onDelete={deleteNote} />
        ))}
      </div>
    </div>
  );
}
export default App;
