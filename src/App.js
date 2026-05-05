import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import "./styles/global.css";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header>
          <h1 className="logo">CINESTREAM</h1>
          <div className="user-tag">Colectivo 4L</div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Details />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;