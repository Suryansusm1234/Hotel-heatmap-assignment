import { useState } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';
import { searchBookings, calculateNights, parseLocalDate, formatShortDate } from '../../utils/dateUtils.js';
import SearchCard from './SearchCard.jsx';

function BookingDetailView({ booking, onBack }) {
  const statusColors = {
    confirmed: { bg: '#dcfce7', text: '#166534' },
    checked_in: { bg: '#dbeafe', text: '#1e40af' },
    checked_out: { bg: '#f3f4f6', text: '#4b5563' },
    cancelled: { bg: '#fee2e2', text: '#991b1b' },
    pending: { bg: '#fef9c3', text: '#854d0e' },
  };
  const colors = statusColors[booking.status] || { bg: '#f0f3ff', text: '#424754' };
  const nights = calculateNights(booking.checkIn, booking.checkOut);
  const amount = Number(booking.totalAmount).toLocaleString('en-IN');

  const detailRow = (icon, text) => (
    <div className="flex items-center" style={{ gap: '8px' }}>
      <span className="material-symbols-outlined" style={{ fontSize: '16px', color: '#424754', width: '16px' }}>
        {icon}
      </span>
      <span style={{ fontSize: '12px', color: '#424754' }}>{text}</span>
    </div>
  );

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center" style={{ gap: '8px', padding: '16px 16px 0 16px' }}>
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            padding: '0',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            color: '#424754',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#0058be')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#424754')}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
            arrow_back
          </span>
        </button>
        <span
          onClick={onBack}
          style={{ fontSize: '12px', color: '#727785', cursor: 'pointer' }}
        >
          Search Results
        </span>
      </div>

      {/* Guest name + status */}
      <div
        className="flex items-center justify-between"
        style={{ padding: '12px 16px 0 16px' }}
      >
        <span style={{ fontSize: '16px', fontWeight: 600, color: '#111c2d' }}>
          {booking.guestName}
        </span>
        <span
          style={{
            fontSize: '10px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '4px',
            textTransform: 'uppercase',
            backgroundColor: colors.bg,
            color: colors.text,
          }}
        >
          {booking.status.replace(/_/g, ' ')}
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', backgroundColor: '#f0f3ff', margin: '12px 16px' }} />

      {/* Detail grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          padding: '0 16px 16px 16px',
        }}
      >
        {detailRow('confirmation_number', booking.id)}
        {detailRow('meeting_room', `Room ${booking.roomNumber} · ${booking.roomType}`)}
        {detailRow('calendar_month', `${formatShortDate(parseLocalDate(booking.checkIn))} – ${formatShortDate(parseLocalDate(booking.checkOut))}`)}
        {detailRow('nightlight', `${nights} Nights`)}
        {detailRow('group', `${booking.guests} Guests`)}
        {detailRow('public', booking.source)}
        {detailRow('currency_rupee', `₹${amount}`)}
      </div>
    </div>
  );
}

function SearchBar() {
  const { state } = useAppContext();
  const [query, setQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);

  const results = query ? searchBookings(state.bookings, query) : [];

  function clearSearch() {
    setQuery('');
    setSelectedBooking(null);
  }

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <span
          className="material-symbols-outlined"
          style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '18px',
            color: '#727785',
            pointerEvents: 'none',
          }}
        >
          search
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: '320px',
            height: '38px',
            padding: '8px 40px 8px 40px',
            fontSize: '13px',
            color: '#111c2d',
            backgroundColor: '#f0f3ff',
            border: '1px solid #c2c6d6',
            borderRadius: '9999px',
            outline: 'none',
            transition: 'width 0.2s ease',
            boxSizing: 'border-box',
          }}
          placeholder="Search by guest or room number..."
        />
        {query && (
          <span
            className="material-symbols-outlined"
            onClick={clearSearch}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '16px',
              color: '#727785',
              cursor: 'pointer',
            }}
          >
            close
          </span>
        )}
      </div>

      {query && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: '0',
              width: '480px',
              zIndex: 100,
              backgroundColor: '#ffffff',
              border: '1px solid #c2c6d6',
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
              maxHeight: '480px',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: '#727785',
                letterSpacing: '0.05em',
                padding: '12px 16px 8px 16px',
              }}
            >
              BOOKINGS ({results.length})
            </div>

            {results.length === 0 ? (
              <div style={{ padding: '32px 16px', textAlign: 'center' }}>
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '40px', color: '#c2c6d6' }}
                >
                  search_off
                </span>
                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#424754',
                    marginTop: '12px',
                  }}
                >
                  No results found
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    color: '#727785',
                    marginTop: '4px',
                  }}
                >
                  Try searching by guest name or room number
                </div>
              </div>
            ) : selectedBooking ? (
              <BookingDetailView
                booking={selectedBooking}
                onBack={() => setSelectedBooking(null)}
              />
            ) : (
              results.map((booking, i) => (
                <div key={booking.id} onClick={() => setSelectedBooking(booking)}>
                  {i > 0 && (
                    <div
                      style={{
                        height: '1px',
                        backgroundColor: '#f0f3ff',
                        margin: '0',
                      }}
                    />
                  )}
                  <SearchCard booking={booking} />
                </div>
              ))
            )}
          </div>

          <div
            style={{
              position: 'fixed',
              inset: '0',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              zIndex: 99,
            }}
            onClick={clearSearch}
          />
        </>   
      )}
    </div>
  );
}

export default SearchBar;
