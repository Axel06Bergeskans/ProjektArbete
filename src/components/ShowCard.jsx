import { Link } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa"

function ShowCard ({ show }) {

  return (
    <div className="show-card">
      <Link to={`/shows/${show.id}`}>
        <img src={show.image?.medium} alt={show.name}/>
        <h2>{show.name}</h2>
        <h3>{show.rating?.average}</h3>
        <button className="favorite-btn"><FaRegHeart /></button>
      </Link>
    </div>
  )
}

export default ShowCard