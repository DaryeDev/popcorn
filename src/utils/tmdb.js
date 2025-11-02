import axios from 'axios'

const API_BASE = 'https://api.themoviedb.org/3'
const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

const api = axios.create({
  baseURL: API_BASE,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'es-ES',
  },
})

export function imageUrl(path) {
  return path ? `${IMG_BASE}${path}` : 'https://placehold.co/500x750?text=Sin+imagen'
}

export async function searchMovies(query, page = 1, filters = {}) {
  if (!query) return { page: 1, results: [], total_pages: 0, total_results: 0 }
  const params = { query, page, include_adult: false, ...filters }
  console.log(params)
  const { data } = await api.get('/search/movie', { params })
  return data
}

export async function getPopular(page = 1) {
  const { data } = await api.get('/movie/popular', { params: { page } })
  return data
}

export async function getMovie(id) {
  const { data } = await api.get(`/movie/${id}`, { params: { append_to_response: 'credits' } })
  return data
}

export async function getGenres() {
  const { data } = await api.get('/genre/movie/list')
  return data.genres
}
