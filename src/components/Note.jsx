import { useState } from "react";

function Note({ note, onDelete }) {
  const [selected, setSelected] = useState(false);

  return (
    <div
      className={`note ${selected ? "selected" : ""}`}
      onClick={() => setSelected(!selected)}
    >
      <div>
        <p>{note.text}</p>
        <small style={{ color: "#666", fontSize: "12px" }}>
          {note.timestamp} {/* ✅ Date & Time */}
        </small>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(note.id);
        }}
      >
        Delete
      </button>
    </div>
  );
}
export default Note;
