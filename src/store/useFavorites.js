import { useEffect, useState } from 'react'

const KEY = 'favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(favorites))
    } catch {
      // ignore
    }
  }, [favorites])

  const isFavorite = (id) => favorites.includes(id)
  const add = (id) => setFavorites(prev => (isFavorite(id) ? prev : [...prev, id]))
  const remove = (id) => setFavorites(prev => prev.filter(m => m !== id))
  const toggle = (id) => (isFavorite(id) ? remove(id) : add(id))

  return { favorites, isFavorite, add, remove, toggle }
}
