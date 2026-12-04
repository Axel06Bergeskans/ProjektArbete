import { Link } from "react-router-dom"

function ShowCard ({ show }) {

  return (
    <div className="show-card">
      <Link to={`/shows/${show.id}`}>
        <img src={show.image?.medium} alt={show.name}/>
        <h2>{show.name}</h2>
        <h3>{show.rating?.average}</h3>
        <button>Favorite</button>
      </Link>
    </div>
  )
}

export default ShowCard