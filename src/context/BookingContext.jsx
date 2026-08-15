import { createContext, useState, useEffect } from 'react';

export const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('cinema_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cinema_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (bookingData) => {
    const newBooking = {
      ...bookingData,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      status: 'active',
      alertDismissed: false
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const getUserBookings = (email) => {
    return bookings.filter(b => b.userEmail === email);
  };

  const clearBookings = (email) => {
    setBookings(prev => prev.filter(b => b.userEmail !== email));
  };

  const cancelShow = (movieTitle, time) => {
    setBookings(prev => prev.map(booking => {
      if (booking.movieTitle === movieTitle && booking.time === time) {
        return { ...booking, status: 'cancelled', alertDismissed: false };
      }
      return booking;
    }));
  };

  const dismissAlert = (bookingId) => {
    setBookings(prev => prev.map(booking => {
      if (booking.id === bookingId || (!booking.id && booking.movieTitle === bookingId)) { // fallback if no ID
        return { ...booking, alertDismissed: true };
      }
      return booking;
    }));
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, getUserBookings, clearBookings, cancelShow, dismissAlert }}>
      {children}
    </BookingContext.Provider>
  );
}
