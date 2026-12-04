import react from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ShowInfo from "./pages/ShowInfo";

export default function App(){
  return(
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shows/:id" element={<ShowInfo />} />
        </Routes>
      </>
  )
}