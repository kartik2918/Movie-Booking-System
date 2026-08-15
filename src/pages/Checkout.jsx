import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './Checkout.css';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  if (!state) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>No active booking found.</h2>
        <button className="btn-primary" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>
          Back to Home
        </button>
      </div>
    );
  }

  const { movie, time, selectedSeats, totalPrice } = state;

  return (
    <div className="checkout-page container">
      <div className="checkout-card glass">
        <div className="success-icon-wrapper">
          <CheckCircle size={64} className="success-icon" />
        </div>
        
        <h1 className="checkout-title">Booking Confirmed!</h1>
        <p className="checkout-subtitle">Your tickets have been sent to your email.</p>

        <div className="ticket-details">
          <div className="ticket-header">
            <h3>{movie.title}</h3>
            <span className="ticket-time">{time}</span>
          </div>
          
          <div className="ticket-body">
            <div className="ticket-row">
              <span className="text-muted">Seats</span>
              <strong>{selectedSeats.join(', ')}</strong>
            </div>
            <div className="ticket-row">
              <span className="text-muted">Screen</span>
              <strong>IMAX 3D</strong>
            </div>
            <div className="ticket-row total">
              <span>Amount Paid</span>
              <strong>₹{totalPrice.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <button className="btn-primary w-100" onClick={() => navigate('/')}>
          Return to Home
        </button>
      </div>
    </div>
  );
}
