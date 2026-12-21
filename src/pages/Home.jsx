import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/omdb";
import Movie from "../components/Movie";

const MOVIE_IDS = ["tt0111161", "tt0068646", "tt0468569", "tt0167260"];

function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const results = await Promise.all(
                    MOVIE_IDS.map((id) => getMovieDetails(id))
                );

                const validMovies = results.filter(
                    (movie) => movie.Response === "True"
                );

                if (validMovies.length === 0) {
                    setError(results[0]?.Error || "Unable to load movies.");
                }

                setMovies(validMovies);
            } catch (err) {
                setError("Unable to load movies.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div>
            <h1>Welcome to Mini Movies</h1>
            <h2>Trending Movies</h2>

            {loading && <p className="error" style={{ color: "white" }}>Loading...</p>}
            {error && <p className="error">{error}</p>}

            <Movie movies={movies} />
        </div>
    );
}

export default Home;