import { parseLocalDate, formatShortDate } from '../../utils/dateUtils.js';

const statusColors = {
  confirmed: { bg: '#dcfce7', text: '#166534' },
  checked_in: { bg: '#dbeafe', text: '#1e40af' },
  checked_out: { bg: '#f3f4f6', text: '#4b5563' },
  cancelled: { bg: '#fee2e2', text: '#991b1b' },
  pending: { bg: '#fef9c3', text: '#854d0e' },
};

function SearchCard({ booking }) {
  const checkInDate = parseLocalDate(booking.checkIn);
  const checkOutDate = parseLocalDate(booking.checkOut);
  const dateDisplay = `${formatShortDate(checkInDate)} – ${formatShortDate(checkOutDate)}`;
  const colors = statusColors[booking.status] || { bg: '#f0f3ff', text: '#424754' };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 16px',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f0f3ff')}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          backgroundColor: '#e7eeff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span
          className="material-symbols-outlined"
          style={{ fontSize: '18px', color: '#0058be' }}
        >
          bedroom_parent
        </span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '13px', fontWeight: 500, color: '#111c2d' }}>
          {booking.guestName}
        </div>
        <div
          style={{
            fontSize: '11px',
            color: '#727785',
            marginTop: '2px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          Room {booking.roomNumber} · {dateDisplay}
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              padding: '1px 6px',
              borderRadius: '4px',
              textTransform: 'uppercase',
              backgroundColor: colors.bg,
              color: colors.text,
            }}
          >
            {booking.status.replace(/_/g, ' ')}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SearchCard;
