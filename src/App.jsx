import React from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./context/MovieContext";
import Home from "./pages/Home";
import ShowInfo from "./pages/ShowInfo";
import Favorite from "./components/Favorite"; 

import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <MovieProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shows/:id" element={<ShowInfo />} />
          <Route path="/my-collection" element={<Favorite />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MovieProvider>
    </>
  )
}