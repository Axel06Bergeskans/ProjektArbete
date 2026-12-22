import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navigation from "../components/Navigation.jsx";
import "./ShowInfo.css";

function ShowInfo() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setShow(null);
    setError(null);

    fetch(`https://api.tvmaze.com/shows/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load show");
        }
        return res.json();
      })
      .then((data) => setShow(data))
      .catch(() => setError("Could not load show"));
  }, [id]);

  return (
    <div className="show-details-page">
      <Navigation />

      <div className="show-back-container">
        <Link to="/" className="show-back-button">
          ← Back to shows
        </Link>
      </div>

      <main className="show-details">
        {error ? (
          <p>{error}</p>
        ) : !show ? (
          <p>Loading...</p>
        ) : (
          <>
            {show.image && (
              <img
                className="show-poster"
                src={show.image.original}
                alt={show.name}
              />
            )}

            <div className="show-information">
              <h1>{show.name}</h1>

              <p className="show-rating">
                ★ {show.rating?.average ?? "N/A"}/10
              </p>

              <div className="show-genres">
                {show.genres.map((genre) => (
                  <span className="show-genre" key={genre}>
                    {genre}
                  </span>
                ))}
              </div>

              <div className="show-summary">
                <h2>Overview</h2>
                <p>
                  {show.summary
                    ? new DOMParser().parseFromString(show.summary, "text/html")
                        .body.textContent
                    : "No description available."}
                </p>
              </div>

              <div className="show-metadata">
                <p>
                  <strong>Language:</strong> {show.language ?? "N/A"}
                </p>
                <p>
                  <strong>Status:</strong> {show.status ?? "N/A"}
                </p>
                <p>
                  <strong>Premiered:</strong> {show.premiered ?? "N/A"}
                </p>
                <p>
                  <strong>Ended:</strong> {show.ended ?? "N/A"}
                </p>
                <p>
                  <strong>Runtime:</strong>{" "}
                  {show.runtime ? `${show.runtime} min` : "N/A"}
                </p>
                <p>
                  <strong>Network:</strong>{" "}
                  {show.network?.name ?? show.webChannel?.name ?? "N/A"}
                </p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default ShowInfo;
