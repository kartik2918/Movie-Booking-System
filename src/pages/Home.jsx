import { useContext, useState } from 'react';
import { MovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';
import './Home.css';

export default function Home() {
  const { movies } = useContext(MovieContext);
  const [activeTab, setActiveTab] = useState('now_showing');
  
  if (!movies || movies.length === 0) {
    return <div className="container" style={{paddingTop: '100px', textAlign: 'center'}}>No movies available. Add some from the Admin panel.</div>;
  }

  const featuredMovie = movies[0];
  const displayedMovies = movies.filter(movie => movie.status === activeTab);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${featuredMovie.image})` }}>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="featured-badge">Featured Premier</span>
          <h1 className="hero-title">{featuredMovie.title}</h1>
          <p className="hero-synopsis">{featuredMovie.synopsis}</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => window.location.href=`/movie/${featuredMovie.id}`}>
              Book Tickets
            </button>
            {featuredMovie.trailerUrl && (
              <a href={featuredMovie.trailerUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                Watch Trailer
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Now Showing Section */}
      <section className="container movies-section">
        <div className="section-header">
          <h2 className="section-title">{activeTab === 'now_showing' ? 'Now Showing' : 'Coming Soon'}</h2>
          <div className="filter-tabs">
            <button className={`tab ${activeTab === 'now_showing' ? 'active' : ''}`} onClick={() => setActiveTab('now_showing')}>Now Showing</button>
            <button className={`tab ${activeTab === 'coming_soon' ? 'active' : ''}`} onClick={() => setActiveTab('coming_soon')}>Coming Soon</button>
          </div>
        </div>
        
        <div className="movies-grid">
          {displayedMovies.length === 0 ? (
            <p className="text-muted">No movies in this category.</p>
          ) : (
            displayedMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
