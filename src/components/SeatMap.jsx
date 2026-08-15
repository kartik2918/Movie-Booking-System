import './SeatMap.css';

export default function SeatMap({ layout, selectedSeats, onSeatClick, pricing }) {
  return (
    <div className="seat-map-container">
      <div className="screen-container">
        <div className="screen"></div>
        <div className="screen-glow"></div>
        <p className="screen-text">SCREEN</p>
      </div>

      <div className="seating-area">
        {layout.map((row, rowIndex) => (
          <div key={`row-${rowIndex}`} className="seat-row">
            <span className="row-label">{row[0]?.row || row[1]?.row}</span>
            <div className="seats">
              {row.map((seat, seatIndex) => {
                if (!seat) return <div key={`gap-${seatIndex}`} className="seat-gap" />;
                
                const isSelected = selectedSeats.includes(seat.id);
                
                let statusClass = 'seat-available';
                if (seat.status === 'occupied') statusClass = 'seat-occupied';
                if (isSelected) statusClass = 'seat-selected';

                return (
                  <button
                    key={seat.id}
                    className={`seat ${statusClass} ${seat.seatClass}`}
                    disabled={seat.status === 'occupied'}
                    onClick={() => onSeatClick(seat)}
                    title={`${seat.id} (${seat.seatClass}) - ₹${seat.price}`}
                  >
                  </button>
                );
              })}
            </div>
            <span className="row-label">{row[0]?.row || row[1]?.row}</span>
          </div>
        ))}
      </div>

      <div className="seat-legend">
        <div className="legend-item">
          <div className="seat seat-available silver"></div>
          <span>Silver (₹{pricing?.silver || 200})</span>
        </div>
        <div className="legend-item">
          <div className="seat seat-available gold"></div>
          <span>Gold (₹{pricing?.gold || 300})</span>
        </div>
        <div className="legend-item">
          <div className="seat seat-available platinum"></div>
          <span>Platinum (₹{pricing?.platinum || 500})</span>
        </div>
        <div className="legend-item">
          <div className="seat seat-selected"></div>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="seat seat-occupied"></div>
          <span>Occupied</span>
        </div>
      </div>
    </div>
  );
}
