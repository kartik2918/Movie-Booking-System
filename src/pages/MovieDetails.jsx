import { useParams, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';
import { showtimes } from '../data/mockData';
import { Play, Calendar, ArrowLeft } from 'lucide-react';
import './MovieDetails.css';

export default function MovieDetails() {
  const { movies } = useContext(MovieContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === id);

  if (!movie) return <div className="container">Movie not found</div>;

  return (
    <div className="movie-details-page">
      <div className="movie-backdrop" style={{ backgroundImage: `url(${movie.image})` }}>
        <div className="backdrop-overlay"></div>
      </div>
      
      <div className="container details-content">
        <button onClick={() => navigate('/')} style={{display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: 'var(--text-main)', fontSize: '1rem', cursor: 'pointer', marginBottom: '24px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', transition: 'background-color 0.2s'}} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}>
          <ArrowLeft size={20} /> Back to Home
        </button>
        <div className="details-layout">
          <div className="details-poster-wrapper">
            <img src={movie.poster} alt={movie.title} className="details-poster" />
          </div>
          
          <div className="details-info">
            <h1 className="details-title">{movie.title}</h1>
            
            <div className="details-meta">
              <span>{movie.duration}</span>
              <span className="separator">•</span>
              <span>{movie.genre.join(', ')}</span>
              <span className="separator">•</span>
              <span>{movie.rating}/10</span>
            </div>

            {movie.trailerUrl && (
              <a href={movie.trailerUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px', textDecoration: 'none'}}>
                <Play size={18} fill="currentColor" /> Watch Trailer
              </a>
            )}

            <p className="details-synopsis">{movie.synopsis}</p>
            
            <div className="details-cast">
              <strong>Director:</strong> {movie.director} <br/>
              <strong>Cast:</strong> {movie.cast.join(', ')}
            </div>

            {movie.status === 'now_showing' ? (
              <div className="showtimes-section glass">
                <h3 className="showtimes-title">
                  <Calendar size={20} />
                  Select Showtime
                </h3>
                <div className="showtimes-grid">
                  {showtimes.map(time => (
                    <button 
                      key={time} 
                      className="showtime-btn"
                      onClick={() => navigate(`/booking/${movie.id}?time=${time}`)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="showtimes-section glass" style={{textAlign: 'center', padding: '40px'}}>
                <h3>Coming Soon to Cinemas</h3>
                <p className="text-muted" style={{marginTop: '8px'}}>Tickets are not yet available for this movie.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
