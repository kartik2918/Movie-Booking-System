import { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookingContext } from '../context/BookingContext';
import { AuthContext } from '../context/AuthContext';
import { ArrowLeft } from 'lucide-react';
import './Payment.css';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addBooking } = useContext(BookingContext);
  const { user } = useContext(AuthContext);
  const state = location.state;

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: '',
    upiId: ''
  });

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      addBooking({
        userEmail: user.email,
        movieTitle: movie.title,
        time,
        seats: selectedSeats,
        totalPrice,
        date: new Date().toISOString()
      });

      setIsProcessing(false);
      navigate('/checkout', { 
        state: { movie, time, selectedSeats, totalPrice } 
      });
    }, 2000);
  };

  return (
    <div className="payment-page container">
      <div className="payment-card glass" style={{ position: 'relative' }}>
        <button className="back-btn" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
          <ArrowLeft size={20} />
          Back
        </button>

        <h2 className="payment-title">Payment Details</h2>
        <p className="payment-subtitle">Complete your booking for {movie.title}</p>

        <div className="payment-methods">
          <button 
            className={`payment-method-btn ${paymentMethod === 'card' ? 'active' : ''}`}
            onClick={() => setPaymentMethod('card')}
            type="button"
          >
            Credit / Debit Card
          </button>
          <button 
            className={`payment-method-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
            onClick={() => setPaymentMethod('upi')}
            type="button"
          >
            UPI
          </button>
        </div>

        <form className="payment-form" onSubmit={handlePayment}>
          {paymentMethod === 'card' ? (
            <>
              <div className="form-group">
                <label>Card Number</label>
                <input 
                  type="text" 
                  name="cardNumber" 
                  placeholder="0000 0000 0000 0000" 
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  required 
                  pattern="\d{16}"
                  title="16 digit card number"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input 
                    type="text" 
                    name="expiry" 
                    placeholder="MM/YY" 
                    value={formData.expiry}
                    onChange={handleInputChange}
                    required 
                    pattern="\d\d/\d\d"
                    title="MM/YY format"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input 
                    type="password" 
                    name="cvv" 
                    placeholder="123" 
                    value={formData.cvv}
                    onChange={handleInputChange}
                    required 
                    pattern="\d{3,4}"
                    title="3 or 4 digit CVV"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Name on Card</label>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </>
          ) : (
            <div className="form-group">
              <label>UPI ID</label>
              <input 
                type="text" 
                name="upiId" 
                placeholder="username@upi" 
                value={formData.upiId}
                onChange={handleInputChange}
                required 
                pattern=".+@.+"
                title="Must be a valid UPI ID"
              />
            </div>
          )}

          <button type="submit" className="btn-primary w-100 pay-btn" disabled={isProcessing}>
            Pay ₹{totalPrice.toFixed(2)}
          </button>
        </form>

        {isProcessing && (
          <div className="processing-overlay">
            <div className="spinner"></div>
            <p>Processing Payment...</p>
          </div>
        )}
      </div>
    </div>
  );
}
