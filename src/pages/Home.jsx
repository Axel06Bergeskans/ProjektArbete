import { useState, useEffect } from "react"
import ShowCard from "../components/ShowCard"

function Home() {

  const [shows, setShows] = useState([])

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows?page=0")
    .then(res => res.json())
    .then(data => {
      setShows(data.slice(0, 20))
    })
  },[])

  return (
    <>
      {shows.map(show => (
        <ShowCard key={show.id} show={show}/>
      ))}
    </>
  )
}

export default Home