# Explorador de Películas (React)

Aplicación en React para buscar, explorar y guardar películas favoritas usando la API de TMDb. Incluye:

- Búsqueda con resultados paginados
- Filtros por género y año
- Vista de detalle con sinopsis, géneros y reparto
- Favoritos persistidos en localStorage
- Rutas con React Router

## Requisitos

- Node.js 20.19 o 22.12 (o superior) recomendado para Vite 7. Si usas Node 20.12 tendrás errores de engine con Vite.

## Configuración de API

1. Crea un archivo `.env` en la raíz del proyecto copiando el ejemplo:

	```
	cp .env.example .env
	```

2. Consigue una API Key gratuita en https://www.themoviedb.org/settings/api y colócala en `.env`:

	```env
	VITE_TMDB_API_KEY=TU_API_KEY_AQUI
	```

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

Si te aparece un error de `Unsupported engine` o de `esbuild EPERM`, actualiza Node a 20.19 o 22.12 y vuelve a instalar dependencias.

## Estructura

- `src/api/tmdb.js`: funciones para consumir la API de TMDb
- `src/store/useFavorites.js`: hook para gestionar favoritos en localStorage
- `src/components/*`: componentes reutilizables (tarjeta, buscador, paginación)
- `src/pages/*`: páginas (Inicio, Detalle, Favoritos)

## Notas

La aplicación está lista para ser evaluada offline (sin ejecutar) revisando el código. Para ver datos reales necesitas configurar la clave de TMDb.
