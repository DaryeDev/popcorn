import { useRouter } from '../utils/router.jsx'

export default function NavBar() {
    const { navigate, url } = useRouter()
    const pathname = url.split('?')[0]
    return (
        <header className="navbar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <ion-icon src="/popcornLogo.svg" class="logo" onClick={(e) => { e.preventDefault(); navigate('/') }}></ion-icon>
            <nav style={{ display: 'flex', gap: 12 }}>
                <button
                    type="button"
                    className="icon-btn"
                    aria-label="Ir al inicio"
                    onClick={() => navigate('/')}
                    style={{ background: pathname === '/' ? 'rgba(255,255,255,0.12)' : 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                    <ion-icon name="home"></ion-icon>
                </button>
                <button
                    type="button"
                    className="icon-btn"
                    aria-label="Ver favoritos"
                    onClick={() => navigate('/favoritos')}
                    style={{ background: pathname === '/favoritos' ? 'rgba(255,255,255,0.12)' : 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                    <ion-icon name="heart"></ion-icon>
                </button>
            </nav>
        </header>
    )
}