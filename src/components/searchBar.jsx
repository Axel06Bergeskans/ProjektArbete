import { Link } from "react-router-dom";

export default function SearchBar() {
  return (
    <div className="searchBar">
      <input type="text" placeholder="Search..." />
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
    </div>
  );
}