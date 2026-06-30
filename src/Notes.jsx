import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import "./Styles/Notes.css";

import Logout from "./Logout.jsx"
function Notes() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    alert("Please login first");
    return;
  }

const { data, error } = await supabase
  .from("notes")
  .select("*")
  .eq("user_id", user.id)
  .order("id", { ascending: false });

  if (error) {
    console.log(error);
  } else {
    setNotes(data);
  }
};


  const saveNote = async () => {
    if (title.trim() === "" || description.trim() === "") {
  alert("Please enter Title and Description");
  return;
}
    const {
      data: { user },
    } = await supabase.auth.getUser();

  let error;

if (editId) {
  ({ error } = await supabase
    .from("notes")
    .update({ title, description })
    .eq("id", editId));
} else {
  ({ error } = await supabase
    .from("notes")
    .insert([
      {
        title,
        description,
        user_id: user.id,
      },
    ]));
}

if (error) {
  alert(error.message);
  return;
}
    setTitle("");
    setDescription("");
    setEditId(null);
    fetchNotes();
  };

  const editNote = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditId(note.id);
  };

  const deleteNote = async (id) => {
    await supabase.from("notes").delete().eq("id", id);
    fetchNotes();
  };

  return (
    <div>
      <h2>Notes</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      <button onClick={saveNote}>
  {editId ? "Update" : "Save"}
</button>
<hr />
<h3></h3>
      <hr />

     {notes.length === 0 ? (
  <p></p>
) : (
  notes.map((note) => (
        <div key={note.id}>
          <h3>{note.title}</h3>

          <p>{note.description}</p>

          <button onClick={() => editNote(note)}>
            Edit
          </button>

          <button onClick={() => deleteNote(note.id)}>
            Delete
          </button>

          <hr />
          <Logout/>
        </div>
      ))
    )}

   
    </div>
  );
}

export default Notes;