import { ViewTransition } from 'react';
import { imageUrl } from '../utils/tmdb.js';

export default function SharedPoster({ movie }) {
  return (
    <ViewTransition name={`poster-${movie.id}`}>
      <img className="card__poster" src={imageUrl(movie.poster_path)} alt={movie.title} />
    </ViewTransition>
  );
}

