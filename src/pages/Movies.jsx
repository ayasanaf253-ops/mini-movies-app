import { useState } from "react";
import SearchForm from "../components/SearchForm";
import Movie from "../components/Movie";
import { searchMovies } from "../services/omdb";

function Movies() {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");

    const handleSearch = async (query) => {
        try {
            const data = await searchMovies(query);

            if (data.Response === "True") {
                setMovies(data.Search);
                setError("");
            } else {
                setMovies([]);
                setError(data.Error);
            }

        } catch (err) {
            setMovies([]);
            setError("Unable to search movies.");
            console.error(err);
        }
    };

    return (
        <div>
            <h1>Search Movies</h1>

            <SearchForm onSearch={handleSearch} />

            {error && <p>{error}</p>}

            <Movie movies={movies} />
        </div>
    );
}

export default Movies;