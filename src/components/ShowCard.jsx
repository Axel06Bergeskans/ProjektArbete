import { Link } from "react-router-dom"

function ShowCard ({ show }) {

  return (
    <div className="show-card">
      <img src={show.image?.medium} alt={show.name}/>
      <h2>{show.name}</h2>
      <h3>{show.rating?.average}</h3>
      <button>Favorite</button>
    </div>
  )
}

export default ShowCard