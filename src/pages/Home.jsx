import { useState, useEffect, useContext } from "react";
import ShowList from "../components/ShowList";
import MovieGenre from "../components/MovieGenre";
import { MovieContext } from "../context/MovieContext";
import Navigation from "../components/Navigation.jsx";

function Home() {
  const [shows, setShows] = useState([]);

  const { selectedGenre } = useContext(MovieContext);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => {
        setShows(data.slice(0, 20));
      });
  }, []);

  const filteredShows =
    selectedGenre.value === "Select Genre"
      ? shows
      : shows.filter((show) => show.genres.includes(selectedGenre.value));

  return (
    <>
      <Navigation>
        <MovieGenre />
      </Navigation>
      <ShowList shows={filteredShows} />
    </>
  );
}

export default Home;
