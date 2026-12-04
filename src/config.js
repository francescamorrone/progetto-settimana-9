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
