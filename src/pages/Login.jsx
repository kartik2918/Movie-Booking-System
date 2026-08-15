import { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Film } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-page container">
      <div className="login-card glass">
        <div className="login-header">
          <Film className="brand-icon" size={32} />
          <h2>Welcome Back</h2>
          <p className="text-muted">Sign in to book tickets or manage the system.</p>
        </div>

        {error && <div className="admin-error" style={{marginBottom: '24px'}}>{error}</div>}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com or admin@cineticket.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter any password (admin123 for admin)"
            />
          </div>
          <button type="submit" className="btn-primary w-100">Sign In</button>
        </form>
        
        <div className="login-footer">
          <p className="text-muted" style={{marginBottom: '8px'}}>Admin credentials: <strong>admin@cineticket.com / admin123</strong></p>
          <p className="text-muted">User credentials: <strong>Any email / Any password</strong></p>
        </div>
      </div>
    </div>
  );
}
