import React from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";
<<<<<<< HEAD
import MovieList from "./pages/MovieList";
import Index from "./pages/index";
=======
import Home from "./pages/Home";
import ShowInfo from "./pages/ShowInfo";
>>>>>>> ee5d18a518ee42106336f17af66c18a4f98589c6

export default function App(){
  return(
      <>
        <Routes>
<<<<<<< HEAD
          <Route path="/" element={<Index />} />
          <Route path="/movies" element={<MovieList />} />
=======
          <Route path="/" element={<Home />} />
          <Route path="/shows/:id" element={<ShowInfo />} />
>>>>>>> ee5d18a518ee42106336f17af66c18a4f98589c6
        </Routes>
      </>
  )
}