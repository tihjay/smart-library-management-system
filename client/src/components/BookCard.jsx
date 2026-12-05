import React from "react";
import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`}>
      <div className="border rounded p-4 shadow hover:shadow-lg">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <p>{book.genre?.name}</p>
      </div>
    </Link>
  );
}
