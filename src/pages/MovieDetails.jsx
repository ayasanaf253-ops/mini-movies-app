import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/omdb";

function MovieDetails() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getMovieDetails(id);

                if (data.Response === "True") {
                    setMovie(data);
                    setError("");
                } else {
                    setMovie(null);
                    setError(data.Error);
                }
            } catch (err) {
                setError("Unable to load movie details.");
                console.error(err);
            }
        };

        fetchDetails();
    }, [id]);

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (!movie) {
        return <p className="error" style={{ color: "white" }}>Loading...</p>;
    }

    return (
        <div className="details">
            <h1>{movie.Title}</h1>

            <img
                src={
                    movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://placehold.co/300x450?text=No+Poster"
                }
                alt={movie.Title}
            />

            <p><strong>Year:</strong> {movie.Year}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Plot:</strong> {movie.Plot}</p>
            <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
        </div>
    );
}

export default MovieDetails;