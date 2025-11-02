import { useRouter } from './utils/router.jsx'
import NavBar from './components/NavBar.jsx'
import Home from './pages/Home.jsx'
import MovieDetail from './pages/MovieDetail.jsx'
import Favorites from './pages/Favorites.jsx'
import { ViewTransition } from 'react'

export default function App() {
  const { url } = useRouter()
  
  return (
    <div className="app">
      <NavBar />
      <main className="container">
      <ViewTransition  key={url}>
          {url.split('?')[0] === '/' ? (
            <Home />
          ) : url.split('?')[0] === '/favoritos' ? (
            <Favorites />
          ) : url.split('?')[0].startsWith('/pelicula/') ? (
            <MovieDetail />
          ) : null}
        </ViewTransition>
      </main>
      {/* <footer className="container" style={{ opacity: .7, fontSize: 12 }}>© {new Date().getFullYear()} – Práctica 2</footer> */}
    </div>
  )
}
