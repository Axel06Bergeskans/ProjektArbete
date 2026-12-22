import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
              <p>Rating: {show.rating?.average ?? "N/A"}</p>
              <p>Genres: {show.genres.join(", ")}</p>
              <p>Language: {show.language}</p>
              <p>Status: {show.status}</p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default ShowInfo;
