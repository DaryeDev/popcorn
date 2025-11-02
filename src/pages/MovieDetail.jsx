import { useEffect, useState } from 'react'
import { useRouter } from '../utils/router.jsx'
import { getMovie } from '../utils/tmdb.js'
import { useFavorites } from '../store/useFavorites.js'
import SharedPoster from '../components/MoviePoster.jsx'
import MoviePlayer from '../components/MoviePlayer.jsx'
import Modal from '../components/Modal.jsx'

export default function MovieDetail() {
  const { url, navigateBack, state } = useRouter()
  const id = url.split('/pelicula/')[1]?.split(/[/?#]/)[0]
  const [movie, setMovie] = useState(state?.movie && String(state.movie.id) === String(id) ? state.movie : null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(!state?.movie || String(state.movie.id) !== String(id))
  const { isFavorite, toggle } = useFavorites()
  const [isPlayerOpen, setIsPlayerOpen] = useState(false)

  const [subtitle, setSubtitle] = useState('')
  useEffect(() => {
    var tempSubtitle = []
    if (movie?.vote_average) {
      tempSubtitle.push(`⭐ ${movie.vote_average?.toFixed?.(1)}`)
    }
    console.log(movie?.runtime)
    if (movie?.runtime) {
      tempSubtitle.push(`${Math.floor(movie.runtime/60)}h ${movie.runtime%60}min`)
    }
    setSubtitle(tempSubtitle.length ? tempSubtitle.join(' · ') : '')
  }, [movie])

  useEffect(() => {
    // Si ya tenemos el estado con la película correspondiente, evitamos la llamada
    if (state?.movie && String(state.movie.id) === String(id)) {
      setMovie(state.movie)
      setLoading(false)
      setError('')
      return
    }

    const run = async () => {
      setLoading(true); setError('')
      try {
        const data = await getMovie(id)
        setMovie(data)
      } catch {
        setError('No se pudo cargar el detalle. Verifica tu conexión y la clave de API.')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [id, state])

  if (loading) return <div className="center">Cargando…</div>
  if (error) return <div className="center" style={{ color: 'tomato' }}>{error}</div>
  if (!movie) return null

  return (
    <div className="movieDetail">
      <button className="button" onClick={navigateBack} style={{ marginBottom: 5 }}>← Volver</button>
      <div className="content">
        <SharedPoster movie={movie} />
        <div>
          <h1 style={{ margin: 0 }}>{movie.title} ({(movie.release_date||'').slice(0,4)})</h1>
          <div className="badge">{subtitle}</div>
          <p>{movie.overview}</p>
          <p><b>Géneros:</b> {movie.genres?.map(g => g.name).join(', ') || '—'}</p>
          <p><b>Reparto:</b> {movie.credits?.cast?.slice(0, 6).map(c => c.name).join(', ') || '—'}</p>
          <div className="buttons">
            <button className="button playButton" onClick={() => setIsPlayerOpen(true)}>
              Ver Película
            </button>
            <button className="button" onClick={() => toggle(movie.id)}>
              <ion-icon name={isFavorite(movie.id) ? 'heart' : 'heart-outline'}></ion-icon>
              {isFavorite(movie.id) ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
            </button>
          </div>
        </div>
      </div>
      <Modal open={isPlayerOpen} onClose={() => setIsPlayerOpen(false)}>
        <MoviePlayer type="movie" id={movie.id} />
      </Modal>
    </div>
  )
}
