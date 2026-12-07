
import { MovieContext } from "../context/MovieContext";
import { useState, useContext } from "react";
import "../index.css";

const genres = [
    {label: "Select Genre", value: "Select Genre"},
    {label: "Drama", value: "Drama"},
    {label: "Sci-Fi", value: "Science-Fiction"},
    {label: "Thriller", value: "Thriller"},
    {label: "Action", value: "Action"},
    {label: "Crime", value: "Crime"},
    {label: "Horror", value: "Horror"},
    {label: "Romance", value: "Romance"},
    {label: "Family", value: "Family"},
    {label: "Sports", value: "Sports"},
    {label: "Comedy", value: "Comedy"},
];

export default function MovieGenre() {
    const [isOpen, setIsOpen] = useState(false);

    const { selectedGenre, setSelectedGenre } = useContext(MovieContext);

    return (
        <div className="dropdown-container">

            <button
                className="genre-button"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{selectedGenre.label}</span>

                <span>{isOpen ? "▲" : "▼"}</span>
            </button>

            {isOpen && (
                <div className="genre-dropdown">
                    {genres.map((genre) => (
                        <button
                            className="genre-option"
                            key={genre.value}
                            onClick={() => {
                                setSelectedGenre(genre);
                                setIsOpen(false);
                            }}
                        >
                            {genre.label}
                        </button>
                    ))}
                </div>
            )}

        </div>
    );
}
