import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import ShowCard from "../components/ShowCard";
import Navigation from "../components/Navigation";

const STORAGE_REVIEWS_KEY = "flixnet_roll4_reviews";

export default function Favorite() {
  const { favorites } = useContext(MovieContext);

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REVIEWS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [formInputs, setFormInputs] = useState({});
  const [formErrors, setFormErrors] = useState({});
  const [savedMessage, setSavedMessage] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }, [reviews]);

  const handleFieldChange = (showId, field, value) => {
    setFormInputs((prev) => ({
      ...prev,
      [showId]: {
        note: prev[showId]?.note ?? reviews[showId]?.note ?? "",
        rating: prev[showId]?.rating ?? reviews[showId]?.rating ?? "",
        [field]: value,
      },
    }));

    setFormErrors((prev) => ({ ...prev, [showId]: "" }));
    setSavedMessage((prev) => ({ ...prev, [showId]: "" }));
  };

  const handleSaveReview = (e, showId) => {
    e.preventDefault();

    const currentNote = (
      formInputs[showId]?.note ??
      reviews[showId]?.note ??
      ""
    ).trim();
    const currentRating = Number(
      formInputs[showId]?.rating ?? reviews[showId]?.rating ?? ""
    );

    if (!currentNote) {
      setFormErrors((prev) => ({
        ...prev,
        [showId]: "Please write a note before saving.",
      }));
      return;
    }

    if (
      !Number.isInteger(currentRating) ||
      currentRating < 1 ||
      currentRating > 5
    ) {
      setFormErrors((prev) => ({
        ...prev,
        [showId]: "Please choose a rating between 1 and 5.",
      }));
      return;
    }

    setReviews((prev) => ({
      ...prev,
      [showId]: {
        note: currentNote,
        rating: currentRating,
      },
    }));

    setFormErrors((prev) => ({ ...prev, [showId]: "" }));
    setSavedMessage((prev) => ({
      ...prev,
      [showId]: "Saved!",
    }));
  };

  return (
    <div className="favorite-page">
      <Navigation />

      <section className="favorite-section">
        <h2>My Collection</h2>

        {favorites.length === 0 ? (
          <div className="favorite-empty">
            <p>You don&apos;t have any favorites yet.</p>
            <Link to="/" className="favorite-back-link">
              Back to overview
            </Link>
          </div>
        ) : (
          <div className="favorite-grid">
            {favorites.map((show) => {
              const noteValue =
                formInputs[show.id]?.note ?? reviews[show.id]?.note ?? "";
              const ratingValue =
                formInputs[show.id]?.rating ?? reviews[show.id]?.rating ?? "";
              const savedReview = reviews[show.id];

              return (
                <div key={show.id} className="favorite-item">
                  <ShowCard show={show} />

                  <form
                    onSubmit={(e) => handleSaveReview(e, show.id)}
                    noValidate
                    className="favorite-review-form"
                  >
                    <label htmlFor={`note-${show.id}`}>Your note:</label>
                    <textarea
                      id={`note-${show.id}`}
                      className="favorite-input"
                      value={noteValue}
                      onChange={(e) =>
                        handleFieldChange(show.id, "note", e.target.value)
                      }
                      placeholder="Write your own note about this show..."
                    />

                    <label htmlFor={`rating-${show.id}`}>Your rating (1-5):</label>
                    <select
                      id={`rating-${show.id}`}
                      className="favorite-input"
                      value={ratingValue}
                      onChange={(e) =>
                        handleFieldChange(show.id, "rating", e.target.value)
                      }
                    >
                      <option value="">Select rating (1-5)</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                    </select>

                    {formErrors[show.id] && (
                      <p className="favorite-error" role="alert">
                        {formErrors[show.id]}
                      </p>
                    )}

                    {savedMessage[show.id] && (
                      <p className="favorite-success">
                        {savedMessage[show.id]}
                      </p>
                    )}

                    <button type="submit" className="favorite-save-btn">
                      Save note &amp; rating
                    </button>
                  </form>

                  {savedReview && (
                    <div className="favorite-saved-review">
                      <p>
                        <strong>Rating:</strong> {savedReview.rating} / 5
                      </p>
                      <p>
                        <strong>Note:</strong> {savedReview.note}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}