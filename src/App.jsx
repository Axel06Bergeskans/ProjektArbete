import React from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import MovieList from "./pages/MovieList";
import Index from "./pages/index";

export default function App(){
  return(
      <>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/movies" element={<MovieList />} />
        </Routes>
      </>
  )
}