
import './App.css'
import BookList from './Booklist'
import BookInput  from './BookInput'
import { useState } from 'react'

function App() {
const [books, setBooks] = useState([]);
const  addBook = (newBook) => {
  setBooks((prev) => [...prev, newBook]);
};
  return (
    <div>
        <BookInput onAdd={addBook}/>
        <BookList books={books}/>
    </div>
  )
}

export default App
