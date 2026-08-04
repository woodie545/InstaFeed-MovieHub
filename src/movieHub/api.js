export const API_KEY = "10be6d60a1e9ebc7b450961338d54753"
export const BASE_URL = "https://api.themoviedb.org/3"
export const IMG_URL = "https://image.tmdb.org/t/p/w500"

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data = await response.json()
    return data.results
}


export const SearchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    const data = await response.json()
    return data.results
}

export const fetchGenre = async () => {
    const response = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)
    const data = await response.json();
    const genreMap = {};
    data.genres.forEach(g => genreMap[g.id]=g.name);
    setGenre(genreMap)
}


export const fetchSliderMovies = async () => {
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}` );
     const data = await res.json();
        // filter only 7.5 and above
      const highRated = data.results.filter((movie) => movie.vote_average >= 7.5);
      setMovies(highRated);
}

