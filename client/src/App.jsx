import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReadingListProvider } from "./context/ReadingListContext";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BooksPage from "./pages/BooksPage";
import BookDetailPage from "./pages/BookDetailPage";
import SpaceBookingPage from "./pages/SpaceBookingPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <ReadingListProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BooksPage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/book-space"
            element={
              <ProtectedRoute>
                <SpaceBookingPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ReadingListProvider>
  );
}

export default App;