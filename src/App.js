import logo from "./logo.svg";
import "./App.css";
import Home from "./components/home/home";
import ViewPlayer from "./components/viewPlayer/viewPlayer";
import AddPlayer from "./components/addPlayer/addPlayer";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Navbar from "./components/navBar/navBar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/view-players" element={<ViewPlayer />} />
        <Route path="/add" element={<AddPlayer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
