import React from "react";
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { state } = useReadingList();

  return (
    <nav>
      <Link to="/">Home</Link>

      <Link to="/reading-list">
        Reading List ({state.books.length})
      </Link>
    </nav>
  );
}
