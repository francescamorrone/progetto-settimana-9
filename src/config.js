export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'
export const OMDB_URL = 'https://www.omdbapi.com/'

export const TOKEN = import.meta.env.VITE_API_TOKEN
export const OMDB_KEY = import.meta.env.VITE_OMDB_KEY

export const authHeaders = () => ({
  Authorization: `Bearer ${TOKEN}`,
})

export const omdbUrl = (params) =>
  `${OMDB_URL}?${new URLSearchParams({ apikey: OMDB_KEY, ...params })}`


export const checkOmdb = (data) => {
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}

export const TMDB_URL = 'https://api.themoviedb.org/3'
export const TMDB_IMG = 'https://image.tmdb.org/t/p/'
export const TMDB_KEY = import.meta.env.VITE_TMDB_KEY
export const NETFLIX_PROVIDER = 8

export const tmdbUrl = (path, params = {}) =>
  `${TMDB_URL}${path}?${new URLSearchParams({ api_key: TMDB_KEY, ...params })}`

export const tmdbImg = (path, size = 'w1280') => `${TMDB_IMG}${size}${path}`