import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { MovieContext } from "../context/MovieContext";
import MovieGenre from "./MovieGenre";
import SearchBar from "./searchBar";

export default function Navigation() {
  const { setSelectedGenre } = useContext(MovieContext);
  const [menuOpen, setMenuOpen] = useState(false);

  function resetGenre() {
    setSelectedGenre({
      label: "Select Genre",
      value: "Select Genre",
    });
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navBar">
      <Link
        to="/"
        className="navTitle"
        onClick={() => {
          resetGenre();
          closeMenu();
        }}
      >
        FlixNet
      </Link>

      <button
        type="button"
        className="hamburger"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={menuOpen ? "navLinks open" : "navLinks"}>
        <Link
          to="/"
          onClick={() => {
            resetGenre();
            closeMenu();
          }}
        >
          Home
        </Link>

        <MovieGenre />

        <Link to="/my-collection" onClick={closeMenu}>
          My Collection
        </Link>

        <SearchBar />
      </div>
    </nav>
  );
}
