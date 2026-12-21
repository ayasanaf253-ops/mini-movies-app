const API_KEY = import.meta.env.VITE_OMDB_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
        throw new Error("API request failed");
    }

    return response.json();
};

export const getMovieDetails = async (id) => {
    const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(id)}`
    );

    if (!response.ok) {
        throw new Error("API request failed");
    }

    return response.json();
};