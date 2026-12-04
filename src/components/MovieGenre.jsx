
import { useState, useContext } from "react";
import "../index.css";
import { MovieContext } from "../context/MovieContext";
import { useState } from "react";
import "../index.css";

const genres = [
    "Action",
    "Comedy",
    "Drama",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Thriller"
];

export default function MovieGenre() {
    const [isOpen, setIsOpen] = useState(false);

    const { selectedGenre, setSelectedGenre } = useContext(MovieContext);
    const [selectedGenre, setSelectedGenre] = useState("Genre");

    return (
        <div className="dropdown-container">

            <button
                className="genre-button"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{selectedGenre}</span>
                <span>{isOpen ? "▲" : "▼"}</span>
            </button>

            {isOpen && (
                <div className="genre-dropdown">
                    {genres.map((genre) => (
                        <button 
                        <button
                            className="genre-option"
                            key={genre}
                            onClick={() => {
                                setSelectedGenre(genre);
                                setIsOpen(false);
                            }}
                        >
                            {genre}
                        </button>
                    ))}
                </div>
            )}

        </div>
    );
}
