import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import About from "./pages/About";
import "./App.css";

function App() {

    return (
        <>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/movies" element={<Movies />} />

                <Route path="/movie/:id" element={<MovieDetails />} />

                <Route path="/about" element={<About />} />

            </Routes>

        </>
    );
}

export default App;