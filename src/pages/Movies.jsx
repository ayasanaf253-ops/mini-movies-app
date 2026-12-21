import { useState } from "react";
import SearchForm from "../components/SearchForm";
import Movie from "../components/Movie";
import { searchMovies } from "../services/omdb";

function Movies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (query) => {
        setLoading(true);
        setError("");

        try {
            const data = await searchMovies(query);

            if (data.Response === "True") {
                setMovies(data.Search);
            } else {
                setMovies([]);
                setError(data.Error);
            }
        } catch (err) {
            setMovies([]);
            setError("Unable to search movies.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Search Movies</h1>

            <SearchForm onSearch={handleSearch} />

            {loading && <p className="error" style={{ color: "white" }}>Loading...</p>}
            {error && <p className="error">{error}</p>}

            <Movie movies={movies} />
        </div>
    );
}

export default Movies;