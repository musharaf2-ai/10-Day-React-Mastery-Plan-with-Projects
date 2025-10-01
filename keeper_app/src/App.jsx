import React, { useState } from 'react'
import Navbar from './components/Navbar'
import CreateArea from './components/createArea'
import Note from './components/Note'

function App() {

  const [notes, setNotes] = useState([]);

  function addNote(newNote) {
    setNotes(prevNotes => [...prevNotes, newNote]);
    console.log("New note added:", newNote);
    console.log("All notes:", notes);
  }

  function deleteNote(id){
    setNotes(prevNotes => {
      return prevNotes.filter((noteItem, index) => {
        return index !== id;
      })
    })
  }
  return (
    <div>
      <Navbar />
      <CreateArea onAdd={addNote} />
      {notes.map((noteItem, index) => {
        return (
        <Note 
        key = {index}
        id = {index}
        title = {noteItem.title}
        content = {noteItem.content}
        onDelete = {deleteNote}
        />
        );
      })}
    </div>
  )
}

export default App
