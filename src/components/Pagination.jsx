export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null
  const prev = () => onPageChange(Math.max(1, page - 1))
  const next = () => onPageChange(Math.min(totalPages, page + 1))
  return (
    <div className="pagination">
      <button onClick={() => onPageChange(1)} disabled={page === 1}>« Primero</button>
      <button onClick={prev} disabled={page === 1}>‹ Anterior</button>
      <span style={{ padding: '6px 10px' }}>{page} / {totalPages}</span>
      <button onClick={next} disabled={page === totalPages}>Siguiente ›</button>
      <button onClick={() => onPageChange(totalPages)} disabled={page === totalPages}>Último »</button>
    </div>
  )
}
