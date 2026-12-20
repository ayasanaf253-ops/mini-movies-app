import MovieCard from "./MovieCard";

function Movie({ movies }) {

    return (
        <div className="movies-container">

            {movies.map((movie) => (
                <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                />
            ))}

        </div>
    );
}

export default Movie;