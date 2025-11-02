import { useEffect, useMemo, useState } from 'react'
import { getGenres, getPopular, searchMovies } from '../utils/tmdb.js'
import { useFavorites } from '../store/useFavorites.js'
import MovieGrid from '../components/MovieGrid.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Pagination from '../components/Pagination.jsx'


export default function Home() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [results, setResults] = useState({ results: [], total_pages: 0, total_results: 0 })
  const [genres, setGenres] = useState([])
  const [genreId, setGenreId] = useState('')
  const [year, setYear] = useState('')
  const { toggle, isFavorite } = useFavorites()

  const [searchParams, _] = useState(new URLSearchParams(window.location.search))
  const searchQuery = searchParams.get('q')
  const searchPage = searchParams.get('p')
  useEffect(() => {
    setQuery(searchQuery?.trim() || '')
  }, [searchQuery])
  useEffect(() => {
    setPage(searchPage || 1)
  }, [searchPage])

  const filters = useMemo(() => ({ with_genres: genreId || undefined, primary_release_year: year || undefined }), [genreId, year])

  useEffect(() => {
    getGenres().then(setGenres).catch(() => {})
  }, [])

  useEffect(() => {
    const run = async () => {
      setLoading(true); setError('')
      try {
        const data = query?.trim() ? await searchMovies(query.trim(), page, filters) : await getPopular(page)
        setResults(data)
        
        const params = [];
        if (query?.trim()) params.push(`q=${encodeURIComponent(query.trim())}`);
        if (page > 1) params.push(`p=${page}`);
        const search = params.length ? `?${params.join('&')}` : "";

        history.replaceState({}, '', `/${search}`);
      } catch {
        setError('Error obteniendo películas. Asegúrate de configurar VITE_TMDB_API_KEY en un archivo .env')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [query, page, filters])

  return (
    <div className="home">
      <div className="controls" style={{ justifyContent: 'flex-end' }}>
        <select disabled={loading||!query?.length} title={(loading||!query?.length)?"Busca por película primero":"Género"} value={genreId} onChange={(e) => { setGenreId(e.target.value); setPage(1) }}>
          <option value="">Todos los géneros</option>
          {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select disabled={loading||!query?.length} title={(loading||!query?.length)?"Busca por película primero":"Año de lanzamiento"} value={year} onChange={(e) => { setYear(e.target.value); setPage(1) }}>
          <option value="">Todos los años</option>
          {Array.from({ length: 50 }, (_, i) => String(new Date().getFullYear() - i)).map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <SearchBar value={query} onChange={setQuery} onSubmit={() => setPage(1)} />
      </div>

      <MovieGrid
        movies={results.results}
        loading={loading}
        error={error}
        onToggleFavorite={toggle}
        isFavorite={isFavorite}
      />

      <Pagination page={results.page ?? page} totalPages={Math.min(results.total_pages ?? 0, 500)} onPageChange={setPage} />
    </div>
  )
}
