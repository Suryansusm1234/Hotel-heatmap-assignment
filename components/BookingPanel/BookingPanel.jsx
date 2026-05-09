import { BookingCard } from './BookingCard.jsx';
import { useAppContext } from '../../context/AppContext.jsx';
import { getBookingsInRange, formatShortDate, parseLocalDate, isSameDay } from '../../utils/dateUtils.js';
import { bookingsToCSV, downloadCSV } from '../../utils/BookingToCSV.js';

function BookingPanel() {
  const { state, dispatch } = useAppContext();
  const { selection, bookings } = state;
  const panelBookings = selection
    ? getBookingsInRange(bookings, selection.start, selection.end)
    : [];
  const totalRoomNights = panelBookings.reduce(
    (sum, b) => sum + Math.round((parseLocalDate(b.checkOut) - parseLocalDate(b.checkIn)) / (1000 * 60 * 60 * 24)),
    0
  );
  function title(){
    if (!selection) return 'No dates selected';
    if (isSameDay(selection.start, selection.end)) {
      return `Bookings for ${formatShortDate(selection.start)}`;
    }
    return `Bookings for ${formatShortDate(selection.start)} – ${formatShortDate(selection.end)}`;
  }
  const res = title()
  return (
    <div
      className="flex flex-col"
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #c2c6d6',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        height: '100%',
        maxHeight: 'calc(100vh - 200px)',      }}
    >
      {/* Section 1 — Panel Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid #c2c6d6' }}>
        <h3
          style={{
            fontSize: '18px',
            fontWeight: 600,
            color: '#111c2d',
            margin: 0,
          }}
        >
          {res}
        </h3>
        {selection && (
          <p
            style={{
              fontSize: '12px',
              color: '#424754',
              margin: '4px 0 0 0',
            }}
          >
            {panelBookings.length} booking{panelBookings.length !== 1 ? 's' : ''} · {totalRoomNights} total room night{totalRoomNights !== 1 ? 's' : ''}
          </p>
        )}
        <div className="flex" style={{ gap: '8px', marginTop: '12px' }}>
          <button
            className="flex items-center"
            style={{
              border: '1px solid #c2c6d6',
              borderRadius: '8px',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#424754',
              backgroundColor: '#f0f3ff',
              cursor: 'pointer',
              gap: '4px',
            }}
            onClick={() => dispatch({ type: 'CLEAR_SELECTION' })}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              close
            </span>
            Clear
          </button>
          <button
            className="flex items-center"
            style={{
              border: '1px solid #c2c6d6',
              borderRadius: '8px',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#424754',
              backgroundColor: '#f0f3ff',
              cursor: panelBookings.length === 0 ? 'not-allowed' : 'pointer',
              gap: '4px',
              disabled: panelBookings.length === 0,
            }}
            onClick={() => {
              if (panelBookings.length === 0) return;
              const csvString = bookingsToCSV(panelBookings);
              downloadCSV(csvString, `bookings_${formatShortDate(selection.start)}_to_${formatShortDate(selection.end)}.csv`);
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              download
            </span>
            Export CSV
          </button>
        </div>
      </div>

      {/* Section 2 — Scrollable booking list */}
      <div
        className="flex flex-col"
        style={{
          overflowY: 'auto',
          flexGrow: 1,
          minHeight: 0,
          padding: '16px',
          gap: '12px',
        }}
      >
        {panelBookings.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center"
            style={{ padding: '40px 0', color: '#727785' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '48px', color: '#c2c6d6' }}>
              calendar_today
            </span>
            <p style={{ fontSize: '14px', color: '#424754', marginTop: '12px' }}>
              {selection ? 'No confirmed bookings in this range' : 'No dates selected'}
            </p>
            <p style={{ fontSize: '12px', color: '#727785', marginTop: '4px' }}>
              {selection ? 'Try selecting a different range' : 'Click or drag on the calendar to see bookings'}
            </p>
          </div>
        ) : (
          panelBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))
        )}
      </div>
      
    </div>
  );
}

export { BookingPanel };
