import React from "react";
import "./Booklist.css";
function BookList({ books }) {
  return (
    <div className="container">
      <div className="book-list">
        {

        books.length === 0 ? (
            <p>No books in wishlist yet</p>
        ) : (books.map((book) => (
            <div key={book.id} className="book-card">
                <h3>{book.title}</h3>
                <p>Genre: {book.genre}</p>   
                <p>Read: {book.read ? "Yes" : "No"}</p>
                <p>Status:{book.read ? "Read" : "Not Read"}</p>
            </div>
        )))
        
        }
        
        {/* {books.map((book) => (
          <div key={book.id}></div>
        ))} */}
      </div>
    </div>
  );
}

export default BookList;
