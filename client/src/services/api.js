// services/api.js

const API_URL = "http://localhost:3000";

export async function getBooks(params = "") {
  const response = await fetch(`${API_URL}/books${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  return response.json();
}

export async function getBook(id) {
  const response = await fetch(`${API_URL}/books/${id}`);

  if (!response.ok) {
    throw new Error("Book not found");
  }

  return response.json();
}