import { Link } from 'react-router-dom';
import { Film, User, Search, Settings } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <Film className="brand-icon" />
          <span>Cine<span className="brand-highlight">Ticket</span></span>
        </Link>
        
        <div className="nav-search">
          <Search className="search-icon" size={18} />
          <input type="text" placeholder="Search movies..." />
        </div>

        <div className="nav-actions">
          <Link to="/admin" className="user-btn" style={{ marginRight: '8px' }} title="Admin Dashboard">
            <Settings size={20} />
          </Link>
          <Link to="/profile" className="user-btn" title="User Profile">
            <User size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
