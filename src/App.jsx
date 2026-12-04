import React from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./pages/MovieList";
import Index from "./pages/index";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import MovieList from "./pages/MovieList";
import Index from "./pages/index";
import { MovieProvider } from "./context/MovieContext";
import MovieList from "./pages/MovieList";
import Index from "./pages/index";
import Home from "./pages/Home";
import ShowInfo from "./pages/ShowInfo";

export default function App() {
  return (
    <>
      <MovieProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/" element={<Index />} />
          <Route path="/movies" element={<MovieList />} />
          <Route path="/" element={<Home />} />
          <Route path="/shows/:id" element={<ShowInfo />} />

        </Routes>
      </MovieProvider>
    </>
  )
}