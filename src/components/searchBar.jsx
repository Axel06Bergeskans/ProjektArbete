import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

export default function SearchBar() {

    const {searchQuery, setSearchQuery} = useContext(MovieContext)

    return (
        <div className="searchContainer">

            <input
                type="text"
                placeholder="Search..."
                className="searchInput"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}>
            </input>
        </div>
    );
}