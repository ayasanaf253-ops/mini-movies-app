import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/omdb";
import Movie from "../components/Movie";

function Home() {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const movieIds = [
            "tt0111161",
            "tt0068646",
            "tt0468569",
            "tt0167260"
        ];

        const fetchMovies = async () => {
            try {
                const results = await Promise.all(
                    movieIds.map(id => getMovieDetails(id))
                );

                const validMovies = results.filter(
                    movie => movie.Response === "True"
                );

                setMovies(validMovies);

            } catch (err) {
                setError("Unable to load movies.");
                console.error(err);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div>
            <h1>Welcome to Mini Movies</h1>

            <h2>Trending Movies</h2>

            {error && <p>{error}</p>}

            <Movie movies={movies} />
        </div>
    );
}

export default Home;
