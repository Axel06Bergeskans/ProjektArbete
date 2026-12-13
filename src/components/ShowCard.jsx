import { useContext } from "react";
import { Link } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { MovieContext } from "../context/MovieContext";

function ShowCard ({ show }) {
  const { toggleFavorite, isFavorite } = useContext(MovieContext);
  const liked = isFavorite(show.id);

  return (
    <div className="show-card">
      <Link to={`/shows/${show.id}`}>
      <div className="card-image">
        <img src={show.image?.medium} alt={show.name}/>
        <div className="card-overlay">
          <h2>{show.name}</h2>
          <h3>Rating: {show.rating?.average}</h3>
        </div>
      </div>
      </Link>
      <button
        type="button"
        className="favorite-btn"
        aria-label={
          liked
            ? `Remove ${show.name} from favorites`
            : `Add ${show.name} to favorites`
        }
        onClick={() => toggleFavorite(show)}
      >
        {liked ? (
          <FaHeart aria-hidden="true" color="red" />
        ) : (
          <FaRegHeart aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export default ShowCard