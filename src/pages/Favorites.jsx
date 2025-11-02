import { useEffect, useState } from 'react'
import MovieGrid from '../components/MovieGrid.jsx'
import { useFavorites } from '../store/useFavorites.js'
import { getMovie } from '../utils/tmdb.js'

export default function Favorites() {
  const { favorites, isFavorite, toggle } = useFavorites()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      if (!favorites || favorites.length === 0) {
        setMovies([])
        return
      }
      setLoading(true); setError('')
      try {
        const data = await Promise.all(favorites.map(id => getMovie(id)))
        if (!cancelled) setMovies(data.filter(Boolean))
      } catch {
        if (!cancelled) setError('No se pudieron cargar tus favoritos.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => { cancelled = true }
  }, [favorites])

  return (
    <div className="favorites">
      <h2>Favoritos</h2>
      <MovieGrid
        movies={movies}
        loading={loading}
        error={error}
        emptyMessage="No tienes favoritos todavía."
        onToggleFavorite={toggle}
        isFavorite={isFavorite}
      />
    </div>
  )
}
