import { useContext } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import MovieGenre from "./MovieGenre";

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
      </div>

      <Link to="/search" className="navSearch" aria-label="Search">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="10.5" cy="10.5" r="7" />
          <path d="M16 16l5 5" />
        </svg>
      </Link>
    </nav>
  );
}
