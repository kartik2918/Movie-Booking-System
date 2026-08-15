import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import './MovieCard.css';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-poster-wrapper">
        <img src={movie.poster} alt={movie.title} className="movie-poster" />
        <div className="movie-overlay">
          {movie.status === 'coming_soon' ? (
            <div className="btn-secondary" style={{backgroundColor: 'transparent', color: 'white', borderColor: 'white'}}>Coming Soon</div>
          ) : (
            <div className="btn-primary">Book Now</div>
          )}
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="meta-item">
            <Star size={14} className="star-icon" fill="currentColor" />
            {movie.rating}
          </span>
          <span className="meta-item">
            <Clock size={14} />
            {movie.duration}
          </span>
        </div>
        <div className="movie-genres">
          {movie.genre.slice(0, 2).map(g => (
            <span key={g} className="genre-tag">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
