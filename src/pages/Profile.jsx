import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BookingContext } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Ticket, AlertTriangle, X } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const { getUserBookings, clearBookings, dismissAlert } = useContext(BookingContext);
  const navigate = useNavigate();

  if (!user) return null;

  const bookings = getUserBookings(user.email);
  const cancelledAlerts = bookings.filter(b => b.status === 'cancelled' && !b.alertDismissed);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="profile-page container">
      {cancelledAlerts.length > 0 && (
        <div className="alerts-container">
          {cancelledAlerts.map((alert, idx) => (
            <div key={alert.id || idx} className="alert-banner glass">
              <div className="alert-content">
                <AlertTriangle size={24} className="alert-icon" />
                <div>
                  <strong>Show Cancelled:</strong> Your booking for <strong>{alert.movieTitle}</strong> at <strong>{alert.time}</strong> has been cancelled by the administrator.
                </div>
              </div>
              <button className="dismiss-btn" onClick={() => dismissAlert(alert.id || alert.movieTitle)}>
                <X size={20} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="profile-header glass">
        <div className="profile-info">
          <div className="avatar">
            <User size={32} />
          </div>
          <div>
            <h1>{user.name}</h1>
            <p className="text-muted">{user.email}</p>
          </div>
        </div>
        <button className="btn-secondary" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </div>

      <div className="bookings-section">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
          <h2 className="section-title" style={{marginBottom: 0}}><Ticket size={24} /> Booking History</h2>
          {bookings.length > 0 && (
            <button className="btn-secondary" onClick={() => clearBookings(user.email)} style={{padding: '8px 16px', fontSize: '0.875rem', borderColor: 'rgba(239, 68, 68, 0.5)', color: '#ef4444'}}>
              Clear History
            </button>
          )}
        </div>
        
        {bookings.length === 0 ? (
          <div className="no-bookings glass">
            <p>You haven't booked any tickets yet.</p>
            <button className="btn-primary" onClick={() => navigate('/')} style={{marginTop: '16px'}}>
              Browse Movies
            </button>
          </div>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking, i) => (
              <div key={i} className={`booking-card glass ${booking.status === 'cancelled' ? 'booking-cancelled' : ''}`}>
                <div className="booking-card-header">
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <h3>{booking.movieTitle}</h3>
                    {booking.status === 'cancelled' && <span className="cancelled-badge">Cancelled</span>}
                  </div>
                  <span className="booking-date">{new Date(booking.date).toLocaleDateString()}</span>
                </div>
                <div className="booking-card-body">
                  <p><strong>Time:</strong> {booking.time}</p>
                  <p><strong>Seats:</strong> {booking.seats.join(', ')}</p>
                  <p className="booking-total">Total: ₹{booking.totalPrice.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
