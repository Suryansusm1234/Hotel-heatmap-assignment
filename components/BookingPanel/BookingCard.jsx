const STATUS_COLORS = {
  confirmed: { bg: '#dcfce7', text: '#166534' },
  pending: { bg: '#fef9c3', text: '#854d0e' },
  cancelled: { bg: '#fee2e2', text: '#991b1b' },
};

function BookingCard({ booking }) {
  const status = STATUS_COLORS[booking.status];
  const amountFormatted = booking.totalAmount.toLocaleString('en-IN');

  return (
    <div
      className="group"
      style={{
        border: '1px solid #c2c6d6',
        borderRadius: '8px',
        padding: '12px',
        backgroundColor: '#ffffff',
        cursor: 'pointer',
        transition: 'background-color 0.15s',
        opacity: booking.status === 'cancelled' ? 0.6 : 1,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f0f3ff')}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ffffff')}
    >
      {/* Top row */}
      <div className="flex items-center justify-between">
        <span
          style={{ fontSize: '13px', fontWeight: 500, color: '#111c2d' }}
        >
          {booking.guestName}
        </span>
        <span
          className="uppercase"
          style={{
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            padding: '2px 8px',
            borderRadius: '9999px',
            backgroundColor: status.bg,
            color: status.text,
          }}
        >
          {booking.status}
        </span>
      </div>

      {/* Detail grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          marginTop: '8px',
        }}
      >
        {/* Row 1 */}
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754' }}>
            meeting_room
          </span>
          <span style={{ fontSize: '11px', color: '#424754' }}>
            Room {booking.roomNumber}
          </span>
        </div>
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754' }}>
            calendar_month
          </span>
          <span style={{ fontSize: '11px', color: '#424754' }}>
            {booking.checkInDisplay}
          </span>
        </div>

        {/* Row 2 */}
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754' }}>
            nightlight
          </span>
          <span style={{ fontSize: '11px', color: '#424754' }}>
            {booking.nights} Nights
          </span>
        </div>
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754' }}>
            group
          </span>
          <span style={{ fontSize: '11px', color: '#424754' }}>
            {booking.guests} Guests
          </span>
        </div>

        {/* Row 3 */}
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754' }}>
            public
          </span>
          <span style={{ fontSize: '11px', color: '#424754' }}>
            {booking.source}
          </span>
        </div>
        <div className="flex items-center" style={{ gap: '4px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754' }}>
            currency_rupee
          </span>
          <span style={{ fontSize: '11px', color: '#424754' }}>
            ₹{amountFormatted}
          </span>
        </div>
      </div>
    </div>
  );
}

export { BookingCard };
