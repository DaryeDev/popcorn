import { useRouter } from '../utils/router.jsx'
import SharedPoster from './MoviePoster.jsx'

export default function MovieCard({ movie, onToggleFavorite, isFavorite }) {
  const { navigate } = useRouter()

  const handleOpenDetail = async (e) => {
    e.preventDefault()
    navigate(`/pelicula/${movie.id}`, { movie })
  }
  return (
    <div className="card" onClick={handleOpenDetail}>
      <SharedPoster movie={movie} />
      <div className="overlay">
        <button className="button" onClick={(e) => { e.stopPropagation(); onToggleFavorite(movie.id) }}>
          <ion-icon name={isFavorite(movie.id) ? 'heart' : 'heart-outline'}></ion-icon>
        </button>
        <div className="information year">{(movie.release_date || '').slice(0,4)}</div>
        <div className="information vote">⭐ {movie.vote_average?.toFixed?.(1) ?? movie.vote_average}</div>
      </div>
    </div>
  )
}
