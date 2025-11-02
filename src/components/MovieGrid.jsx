import MovieCard from './MovieCard.jsx'

export default function MovieGrid({
  movies,
  loading,
  error,
  emptyMessage = 'No hay resultados',
  onToggleFavorite,
  isFavorite,
  skeletonCount = 12,
}) {
  if (error) return <div className="center" style={{ color: 'tomato' }}>{error}</div>

  const showEmpty = !loading && (!movies || movies.length === 0)

  return (
    <>
      {showEmpty && (
        <div className="center">{emptyMessage}</div>
      )}

      <div className="grid">
        {loading
          ? Array.from({ length: skeletonCount }).map((_, i) => (
              <div className="card" key={`skeleton-${i}`} aria-hidden>
                <div className="skel skel-poster"></div>
                <div className="overlay" style={{ opacity: 1 }}>
                  <div className="skel skel-chip" style={{ left: 10, position: 'absolute', bottom: 10 }}></div>
                  <div className="skel skel-chip" style={{ right: 10, position: 'absolute', bottom: 10 }}></div>
                </div>
              </div>
            ))
          : movies?.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onToggleFavorite={onToggleFavorite} isFavorite={isFavorite} />
            ))}
      </div>
    </>
  )
}


