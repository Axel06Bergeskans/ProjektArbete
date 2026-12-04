import React from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./context/MovieContext";
import MovieList from "./pages/MovieList";
import Home from "./pages/Home";
import ShowInfo from "./pages/ShowInfo";

export default function App() {
  return (
    <>
      <MovieProvider>
        <Routes>
          <Route path="/movies" element={<MovieList />} />
          <Route path="/" element={<Home />} />
          <Route path="/shows/:id" element={<ShowInfo />} />

        </Routes>
      </MovieProvider>
    </>
  )
}