import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBook } from "../services/api";

export default function BookDetailPage() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const bookData = await getBook(id);
        setBook(bookData);

        const reviewsResponse = await fetch(
          `http://localhost:3000/reviews/book/${id}`
        );

        const reviewsData = await reviewsResponse.json();

        if (Array.isArray(reviewsData)) {
          setReviews(reviewsData);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  const handleSubmitReview = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rating: Number(rating),
            comment,
            userId: "demo-user",
            bookId: id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create review");
      }

      const newReview = await response.json();

      setReviews((prev) => [...prev, newReview]);

      setRating(5);
      setComment("");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{book.title}</h1>

      <h3>{book.author}</h3>

      <p>{book.description}</p>

      <p>
        <strong>Genre:</strong> {book.genre?.name}
      </p>

      <p>
        <strong>ISBN:</strong> {book.isbn}
      </p>

      <hr />

      <h2>Add Review</h2>

      <div>
        <label>Rating (1-5)</label>
        <br />

        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Comment</label>
        <br />

        <textarea
          rows="4"
          cols="50"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <br />

      <button onClick={handleSubmitReview}>
        Submit Review
      </button>

      <hr />

      <h2>Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div
            key={review.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <p>⭐ {review.rating}/5</p>
            <p>{review.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}