import React, { useEffect, useState } from "react";
import { getBooks } from "../services/api";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import SortControl from "../components/SortControl";
import SkeletonCard from "../components/SkeletonCard";
import useDebounce from "../hooks/useDebounce";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    async function loadBooks() {
      try {
        setLoading(true);

        let query = `?search=${debouncedSearch}`;

        if (genre) {
          query += `&genre=${genre}`;
        }

        if (sortBy) {
          query += `&sortBy=${sortBy}`;
        }

        const data = await getBooks(query);

        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, [debouncedSearch, genre, sortBy]);

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Library Catalog</h1>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <GenreFilter
        genres={genres}
        selectedGenre={genre}
        setSelectedGenre={setGenre}
      />

      <SortControl
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {loading && (
        <div className="grid grid-cols-4 gap-4">
          {[...Array(8)].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      )}

      {!loading && books.length === 0 && (
        <h2>No books found</h2>
      )}

      {!loading && books.length > 0 && (
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))}
        </div>
      )}
    </div>
  );
}