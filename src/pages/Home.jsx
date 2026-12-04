import { useState, useEffect } from "react";
import ShowList from "../components/ShowList";
import Navigation from "../components/Navigation.jsx";

function Home() {
  const [shows, setShows] = useState([]);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => {
        setShows(data.slice(0, 20));
      });
  }, []);

  return (
    <>
      <Navigation />

      <ShowList shows={shows} />
    </>
  );
}

export default Home;
