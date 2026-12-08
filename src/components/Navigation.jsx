import { useContext } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import MovieGenre from "./MovieGenre";
import SearchBar from "./searchBar";

export default function Navigation() {
  const { setSelectedGenre } = useContext(MovieContext);

  function resetGenre() {
    setSelectedGenre({
      label: "Select Genre",
      value: "Select Genre",
    });
  }

  return (
    <nav className="navBar">
      <Link to="/" className="navTitle" onClick={resetGenre}>
        FlixNet
      </Link>

      <div className="navLinks">
        <Link to="/" onClick={resetGenre}>
          Home
        </Link>

        <MovieGenre />

        <Link to="/my-collection">My Collection</Link>

        <SearchBar />
      </div>
    </nav>
  );
}
