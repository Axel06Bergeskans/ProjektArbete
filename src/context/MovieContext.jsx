import { createContext, useEffect, useState } from "react";

export const MovieContext = createContext();

export function MovieProvider({ children }) {
    const [selectedGenre, setSelectedGenre] = useState({ label: "Select Genre", value: "Select Genre" });
    const [searchQuery, setSearchQuery] = useState("");

    const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("flixnet_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("flixnet_favorites", JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  const toggleFavorite = (show) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === show.id);
      if (exists) {
        return prev.filter((item) => item.id !== show.id);
      }
      return [...prev, show];
    });
  };

  const isFavorite = (showId) => {
    return favorites.some((item) => item.id === showId);
  };

    return (
        <MovieContext.Provider
            value={{
                selectedGenre,
                setSelectedGenre,
                searchQuery,
                setSearchQuery,
                favorites,
                toggleFavorite,
                isFavorite,
            }}
        >
            {children}
        </MovieContext.Provider>
    );
}