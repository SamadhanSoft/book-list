import React from "react";
import "./BookInput.css";
import { useState } from "react";

function BookInput({ onAdd }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Fiction");

  const handleAdd = () => {
    if (title.trim() === "") return;

    const newBook = {
      id: Date.now(),
      title,
      genre,
      read: false,
    };

    onAdd(newBook);
    setTitle("");
    setGenre("Fiction");
  };

  return (
    <div>
      <h2>Book Input</h2>
      <div className="book-input">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option>Fiction</option>
          <option>Non-fiction</option>
          <option>Fantasy</option>
          <option>Biography</option>
        </select>
        <button onClick={handleAdd}>Add Book</button>
      </div>
    </div>
  );
}
export default BookInput;
