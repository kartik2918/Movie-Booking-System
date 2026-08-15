// import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { MovieContext } from '../context/MovieContext';
import { BookingContext } from '../context/BookingContext';
import { AuthContext } from '../context/AuthContext';
import { generateSeats } from '../data/mockData';
import SeatMap from '../components/SeatMap';
import { ArrowLeft } from 'lucide-react';
import './Booking.css';

export default function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const time = searchParams.get('time');
  const navigate = useNavigate();
  const { movies } = useContext(MovieContext);
  const { addBooking, bookings } = useContext(BookingContext);
  const { user } = useContext(AuthContext);
  
  const movie = movies.find(m => m.id === id);
  const [layout, setLayout] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (movie) {
      const baseLayout = generateSeats(movie?.pricing);
      
      // Mark actual user bookings as permanently occupied
      const relevantBookings = bookings.filter(b => b.movieTitle === movie.title && b.time === time);
      const bookedSeatIds = new Set();
      relevantBookings.forEach(b => {
        b.seats.forEach(s => bookedSeatIds.add(s));
      });

      const finalLayout = baseLayout.map(row => 
        row.map(seat => {
          if (!seat) return null;
          if (bookedSeatIds.has(seat.id)) {
            return { ...seat, status: 'occupied' };
          }
          return seat;
        })
      );

      setLayout(finalLayout);
    }
  }, [movie, time, bookings]);

  if (!movie || !time) return <div className="container">Invalid booking details</div>;

  const handleSeatClick = (seat) => {
    setSelectedSeats(prev => {
      const isSelected = prev.includes(seat.id);
      let newSelected;
      if (isSelected) {
        newSelected = prev.filter(id => id !== seat.id);
        setTotalPrice(current => current - seat.price);
      } else {
        if (prev.length >= 8) {
          alert('You can only select up to 8 seats');
          return prev;
        }
        newSelected = [...prev, seat.id];
        setTotalPrice(current => current + seat.price);
      }
      return newSelected;
    });
  };

  const handleCheckout = () => {
    if (selectedSeats.length === 0) return;

    navigate('/payment', { 
      state: { movie, time, selectedSeats, totalPrice } 
    });
  };

  return (
    <div className="booking-page container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="booking-layout">
        <div className="seating-section glass">
          <div className="booking-header">
            <h2>Select Seats</h2>
            <p className="booking-meta">{movie.title} • {time}</p>
          </div>
          
          <SeatMap 
            layout={layout} 
            selectedSeats={selectedSeats} 
            onSeatClick={handleSeatClick} 
            pricing={movie.pricing}
          />
        </div>

        <div className="booking-sidebar">
          <div className="summary-card glass">
            <h3 className="summary-title">Booking Summary</h3>
            
            <div className="summary-movie">
              <img src={movie.poster} alt={movie.title} className="summary-poster" />
              <div>
                <h4>{movie.title}</h4>
                <p className="text-muted">{time}</p>
              </div>
            </div>

            <div className="summary-details">
              <div className="summary-row">
                <span>Selected Seats ({selectedSeats.length})</span>
                <span className="selected-seats-list">
                  {selectedSeats.length > 0 ? selectedSeats.join(', ') : '-'}
                </span>
              </div>
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button 
              className="btn-primary w-100 checkout-btn" 
              disabled={selectedSeats.length === 0}
              onClick={handleCheckout}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
