import React, { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("/api/notes")
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  const addNote = () => {
    fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    }).then(() => setNotes([...notes, { text }]));
  };

  return (
    <div>
      <h1>CloudNotes</h1>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={addNote}>Add Note</button>
      <ul>
        {notes.map((n, i) => <li key={i}>{n.text}</li>)}
      </ul>
    </div>
  );
}

export default App;
