import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBook } from "../services/api";

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [borrowing, setBorrowing] = useState(false);
  const [borrowMessage, setBorrowMessage] = useState("");

  const [error, setError] = useState("");

  // Load the selected book and its reviews.
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const bookData = await getBook(id);

        if (!bookData) {
          throw new Error("Book not found");
        }

        setBook(bookData);

        const reviewsResponse = await fetch(
          `http://localhost:3000/reviews/book/${id}`
        );

        if (!reviewsResponse.ok) {
          throw new Error("Failed to load reviews");
        }

        const reviewsData = await reviewsResponse.json();

        if (Array.isArray(reviewsData)) {
          setReviews(reviewsData);
        } else {
          setReviews([]);
        }
      } catch (err) {
        setError(err.message || "Failed to load book");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  // Create a borrow request for the logged-in user.
  const handleBorrowRequest = async () => {
    try {
      setBorrowing(true);
      setBorrowMessage("");

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please log in before requesting a book.");
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:3000/borrow-requests",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            bookId: id,
          }),
        }
      );

      let responseData = null;

      try {
        responseData = await response.json();
      } catch {
        responseData = null;
      }

      if (!response.ok) {
        throw new Error(
          responseData?.message ||
            "Failed to create borrow request"
        );
      }

      setBorrowMessage(
        `Borrow request submitted successfully. Status: ${
          responseData.status || "PENDING"
        }`
      );
    } catch (err) {
      setBorrowMessage(
        err.message || "Failed to create borrow request"
      );
    } finally {
      setBorrowing(false);
    }
  };

  // Submit a review using the logged-in user's JWT.
  const handleSubmitReview = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please log in before submitting a review.");
        navigate("/login");
        return;
      }

      const numericRating = Number(rating);

      if (
        !Number.isInteger(numericRating) ||
        numericRating < 1 ||
        numericRating > 5
      ) {
        alert("Rating must be between 1 and 5.");
        return;
      }

      if (!comment.trim()) {
        alert("Please enter a comment.");
        return;
      }

      const response = await fetch(
        "http://localhost:3000/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            rating: numericRating,
            comment: comment.trim(),
            bookId: id,
          }),
        }
      );

      let responseData = null;

      try {
        responseData = await response.json();
      } catch {
        responseData = null;
      }

      if (!response.ok) {
        throw new Error(
          responseData?.message ||
            "Failed to create review"
        );
      }

      setReviews((previousReviews) => [
        ...previousReviews,
        responseData,
      ]);

      setRating(5);
      setComment("");
    } catch (err) {
      alert(err.message || "Failed to create review");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!book) {
    return <h2>Book not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{book.title}</h1>

      <h3>{book.author}</h3>

      <p>
        <strong>Genre:</strong>{" "}
        {book.genre?.name ||
          (book.genreId
            ? `Genre ${book.genreId}`
            : "Not specified")}
      </p>

      <p>
        <strong>ISBN:</strong> {book.isbn}
      </p>

      <p>
        <strong>Total Copies:</strong> {book.totalCopies}
      </p>

      {/* Borrow request section */}
      <div style={{ marginTop: "20px", marginBottom: "20px" }}>
        <button
          type="button"
          onClick={handleBorrowRequest}
          disabled={borrowing}
        >
          {borrowing
            ? "Sending Request..."
            : "Request to Borrow"}
        </button>

        {borrowMessage && (
          <p style={{ marginTop: "10px" }}>
            {borrowMessage}
          </p>
        )}
      </div>

      <hr />

      {/* Review form */}
      <h2>Add Review</h2>

      <form onSubmit={handleSubmitReview}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="rating">
            Rating (1-5)
          </label>

          <br />

          <input
            id="rating"
            type="number"
            min="1"
            max="5"
            step="1"
            value={rating}
            onChange={(event) =>
              setRating(event.target.value)
            }
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="comment">
            Comment
          </label>

          <br />

          <textarea
            id="comment"
            value={comment}
            onChange={(event) =>
              setComment(event.target.value)
            }
            rows="4"
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
        >
          {submitting
            ? "Submitting..."
            : "Submit Review"}
        </button>
      </form>

      <hr />

      {/* Existing reviews */}
      <h2>Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div
            key={review.id}
            style={{
              marginBottom: "15px",
              paddingBottom: "10px",
              borderBottom: "1px solid #ccc",
            }}
          >
            <p>
              <strong>Rating:</strong>{" "}
              {review.rating}/5
            </p>

            <p>
              <strong>Comment:</strong>{" "}
              {review.comment || "No comment"}
            </p>

            {review.user?.email && (
              <p>
                <strong>Reviewer:</strong>{" "}
                {review.user.email}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}