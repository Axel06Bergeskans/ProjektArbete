import { useState, useEffect, useContext } from "react";
import ShowList from "../components/ShowList";
import { MovieContext } from "../context/MovieContext";
import Navigation from "../components/Navigation.jsx";

function Home() {
  const [shows, setShows] = useState([]);
  const [error, setError] = useState(false);

  const { selectedGenre, searchQuery } = useContext(MovieContext);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Något gick fel");
        }
        return res.json();
      })
      .then((data) => {
        setShows(data);
      })
      .catch((error) => {
        console.error("Kunde inte hämta program", error);
        setError(true);
      });
  }, []);

  const genreFilteredShows =
    selectedGenre.value === "Select Genre"
      ? shows
      : shows.filter((show) => show.genres.includes(selectedGenre.value));

  const filteredShows = genreFilteredShows.filter((show) =>
    (show.name ?? "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navigation />
      {error ? (
        <p role="alert" className="error-message">
          Kunde inte ladda program just nu. Försök igen senare.
        </p>
      ) : (
        <ShowList shows={filteredShows} />
      )}
    </>
  );
}

export default Home;
