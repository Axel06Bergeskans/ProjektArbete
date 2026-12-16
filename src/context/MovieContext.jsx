import { createContext, useState } from "react";

export const MovieContext = createContext();

export function MovieProvider({ children }) {
    const [selectedGenre, setSelectedGenre] = useState({ label: "Select Genre", value: "Select Genre" });
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <MovieContext.Provider
            value={{
                selectedGenre,
                setSelectedGenre,
                searchQuery,
                setSearchQuery,
            }}
        >
            {children}
        </MovieContext.Provider>
    );
}