import { useEffect, useMemo } from 'react';

function buildVideasyUrl({ type = 'movie', id, params = {} }) {
  const base = 'https://player.videasy.net';
  let path = '';
  if (type === 'movie') path = `/movie/${id}`;
  else if (type === 'tv') path = `/tv/${id}`; // extended forms not used here
  else if (type === 'anime') path = `/anime/${id}`;
  const url = new URL(base + path);
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    url.searchParams.set(k, String(v));
  });
  return url.toString();
}

export default function MoviePlayer({ type = 'movie', id, color = '3B82F6', overlay = true, progressStartSeconds = 0 }) {
  const src = useMemo(() => buildVideasyUrl({ type, id, params: { color, overlay: overlay ? 'true' : undefined, progress: progressStartSeconds || undefined } }), [type, id, color, overlay, progressStartSeconds]);

  useEffect(() => {
    function onMessage(event) {
      try {
        const payload = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (payload && payload.id && payload.type && typeof payload.progress !== 'undefined') {
          const key = `player_wprogress_${payload.type}_${payload.id}`;
          localStorage.setItem(key, JSON.stringify(payload));
        }
      } catch {
        // ignore non-JSON messages
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div className="player">
      <div className="player__ratio">
        <iframe
          src={src}
          title="Player"
          allow="encrypted-media"
          allowFullScreen
          frameBorder="0"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
}

