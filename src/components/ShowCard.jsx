import { Link } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa"

function ShowCard ({ show }) {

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
      <button className="favorite-btn" aria-label={`Add ${show.name} to favorites`}><FaRegHeart aria-hidden="true" /></button>
    </div>
  )
}

export default ShowCard