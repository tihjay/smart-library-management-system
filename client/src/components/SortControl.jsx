import React from "react";
export default function SortControl({ sortBy, setSortBy }) {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
    >
      <option value="">Sort By</option>
      <option value="title">Title</option>
      <option value="author">Author</option>
    </select>
  );
}
