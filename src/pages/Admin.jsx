import { useState, useContext, useEffect } from 'react';
import { MovieContext } from '../context/MovieContext';
import { BookingContext } from '../context/BookingContext';
import { Search, Plus, Trash2, Settings, AlertCircle, CalendarOff } from 'lucide-react';
import './Admin.css';

export default function Admin() {
  const { movies, addMovie, deleteMovie } = useContext(MovieContext);
  const { bookings, cancelShow } = useContext(BookingContext);
  const [apiKey, setApiKey] = useState(localStorage.getItem('omdb_api_key') || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [silverPrice, setSilverPrice] = useState('200');
  const [goldPrice, setGoldPrice] = useState('300');
  const [platinumPrice, setPlatinumPrice] = useState('500');
  const [movieStatus, setMovieStatus] = useState('now_showing');
  const [trailerUrl, setTrailerUrl] = useState('');

  useEffect(() => {
    localStorage.setItem('omdb_api_key', apiKey);
  }, [apiKey]);

  const activeShows = [];
  const seenShows = new Set();
  bookings.forEach(booking => {
    if (booking.status !== 'cancelled') {
      const showKey = `${booking.movieTitle}|${booking.time}`;
      if (!seenShows.has(showKey)) {
        seenShows.add(showKey);
        activeShows.push({ movieTitle: booking.movieTitle, time: booking.time });
      }
    }
  });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!apiKey) {
      setError('Please provide an OMDB API Key first.');
      return;
    }
    if (!searchQuery) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(searchQuery)}&apikey=${apiKey}`);
      const data = await res.json();
      
      if (data.Response === 'True') {
        setSearchResults(data.Search.filter(m => m.Type === 'movie'));
      } else {
        setError(data.Error);
        setSearchResults([]);
      }
    } catch (err) {
      setError('Failed to fetch from OMDB.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMovie = async (imdbID) => {
    if (!silverPrice || !goldPrice || !platinumPrice) {
      alert('Please set prices for all seat classes (Silver, Gold, Platinum) before adding.');
      return;
    }

    if (movies.some(m => m.id === imdbID)) {
      alert('Movie is already in the system!');
      return;
    }

    try {
      // Fetch full details
      const res = await fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`);
      const data = await res.json();

      if (data.Response === 'True') {
        const newMovie = {
          id: data.imdbID,
          title: data.Title,
          poster: data.Poster !== 'N/A' ? data.Poster : 'https://via.placeholder.com/300x450?text=No+Poster',
          image: data.Poster !== 'N/A' ? data.Poster : 'https://via.placeholder.com/1200x600?text=No+Image', // OMDB doesn't provide banners usually, fallback to poster
          synopsis: data.Plot !== 'N/A' ? data.Plot : 'No synopsis available.',
          rating: data.imdbRating !== 'N/A' ? data.imdbRating : 'NR',
          duration: data.Runtime !== 'N/A' ? data.Runtime : '120 min',
          genre: data.Genre !== 'N/A' ? data.Genre.split(', ') : ['Drama'],
          cast: data.Actors !== 'N/A' ? data.Actors.split(', ') : ['Unknown'],
          director: data.Director !== 'N/A' ? data.Director : 'Unknown',
          status: movieStatus,
          trailerUrl: trailerUrl || null,
          pricing: {
            silver: Number(silverPrice),
            gold: Number(goldPrice),
            platinum: Number(platinumPrice)
          }
        };
        addMovie(newMovie);
        alert(`${newMovie.title} added successfully!`);
      }
    } catch (err) {
      alert('Failed to add movie.');
    }
  };

  return (
    <div className="admin-page container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        
        <div className="api-key-section glass">
          <Settings size={20} className="text-muted" />
          <input 
            type="text" 
            placeholder="Enter OMDB API Key" 
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="api-input"
          />
          {!apiKey && <span className="api-warning"><AlertCircle size={14}/> Required</span>}
        </div>
      </div>

      <div className="admin-grid">
        {/* Search & Add Section */}
        <div className="admin-panel glass">
          <h2>Add New Movie</h2>
          <form onSubmit={handleSearch} className="admin-search-form">
            <input 
              type="text" 
              placeholder="Search movie title (e.g. Inception)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="admin-search-input"
            />
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Searching...' : <Search size={18} />}
            </button>
          </form>

          <div className="admin-pricing-setup glass" style={{padding: '16px', borderRadius: '8px', marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
            <div>
              <label style={{display: 'block', fontSize: '0.875rem', marginBottom: '4px', color: 'var(--text-muted)'}}>Silver Price (₹)</label>
              <input type="number" className="api-input" value={silverPrice} onChange={e => setSilverPrice(e.target.value)} required style={{width: '100px'}} />
            </div>
            <div>
              <label style={{display: 'block', fontSize: '0.875rem', marginBottom: '4px', color: 'var(--text-muted)'}}>Gold Price (₹)</label>
              <input type="number" className="api-input" value={goldPrice} onChange={e => setGoldPrice(e.target.value)} required style={{width: '100px'}} />
            </div>
            <div>
              <label style={{display: 'block', fontSize: '0.875rem', marginBottom: '4px', color: 'var(--text-muted)'}}>Platinum Price (₹)</label>
              <input type="number" className="api-input" value={platinumPrice} onChange={e => setPlatinumPrice(e.target.value)} required style={{width: '100px'}} />
            </div>
            <div>
              <label style={{display: 'block', fontSize: '0.875rem', marginBottom: '4px', color: 'var(--text-muted)'}}>Status</label>
              <select className="api-input" value={movieStatus} onChange={e => setMovieStatus(e.target.value)} style={{width: '150px', backgroundColor: 'var(--bg-dark)'}}>
                <option value="now_showing">Now Showing</option>
                <option value="coming_soon">Coming Soon</option>
              </select>
            </div>
            <div>
              <label style={{display: 'block', fontSize: '0.875rem', marginBottom: '4px', color: 'var(--text-muted)'}}>Trailer URL (Optional)</label>
              <input type="url" className="api-input" placeholder="e.g. https://youtube.com/..." value={trailerUrl} onChange={e => setTrailerUrl(e.target.value)} style={{width: '250px'}} />
            </div>
          </div>

          {error && <div className="admin-error">{error}</div>}

          <div className="search-results">
            {searchResults.map(movie => (
              <div key={movie.imdbID} className="search-result-card">
                <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/50x75'} alt={movie.Title} />
                <div className="result-info">
                  <h4>{movie.Title}</h4>
                  <p>{movie.Year}</p>
                </div>
                <button 
                  className="btn-secondary add-btn"
                  onClick={() => handleAddMovie(movie.imdbID)}
                >
                  <Plus size={16} /> Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Current Movies List Section */}
        <div className="admin-panel glass">
          <h2>Current Catalog ({movies.length})</h2>
          
          <div className="catalog-list">
            {movies.length === 0 ? (
              <p className="text-muted">No movies in catalog.</p>
            ) : (
              movies.map(movie => (
                <div key={movie.id} className="catalog-item">
                  <div className="catalog-item-info">
                    <img src={movie.poster} alt={movie.title} className="catalog-thumb" />
                    <div>
                      <h4>{movie.title}</h4>
                      <p className="text-muted">{movie.genre.join(', ')}</p>
                    </div>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteMovie(movie.id)}
                    title="Remove movie"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Manage Active Shows Section */}
        <div className="admin-panel glass" style={{ gridColumn: '1 / -1' }}>
          <h2>Manage Active Shows</h2>
          <div className="catalog-list">
            {activeShows.length === 0 ? (
              <p className="text-muted">No active shows with bookings at the moment.</p>
            ) : (
              activeShows.map((show, idx) => (
                <div key={idx} className="catalog-item" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div className="catalog-item-info">
                    <div>
                      <h4>{show.movieTitle}</h4>
                      <p className="text-muted">Showtime: {show.time}</p>
                    </div>
                  </div>
                  <button 
                    className="btn-secondary"
                    style={{borderColor: 'rgba(239, 68, 68, 0.5)', color: '#ef4444', display: 'flex', gap: '8px', alignItems: 'center'}}
                    onClick={() => {
                      if(window.confirm(`Are you sure you want to cancel ${show.movieTitle} at ${show.time}?`)) {
                        cancelShow(show.movieTitle, show.time);
                      }
                    }}
                    title="Cancel Show"
                  >
                    <CalendarOff size={18} /> Cancel Show
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
