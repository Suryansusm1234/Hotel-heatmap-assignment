import { BookingCard } from './BookingCard.jsx';

const MOCK_BOOKINGS = [
  {
    id: 'BK1001',
    guestName: 'Robert Robertson',
    roomNumber: '402',
    roomType: 'Suite',
    checkIn: '2026-02-10',
    checkOut: '2026-02-13',
    nights: 3,
    guests: 2,
    status: 'confirmed',
    source: 'Direct',
    totalAmount: 120000,
    checkInDisplay: 'Feb 10 – Feb 13',
  },
  {
    id: 'BK1002',
    guestName: 'Alice Cooper',
    roomNumber: '101',
    roomType: 'Standard',
    checkIn: '2026-02-11',
    checkOut: '2026-02-12',
    nights: 1,
    guests: 1,
    status: 'pending',
    source: 'Expedia',
    totalAmount: 15000,
    checkInDisplay: 'Feb 11 – Feb 12',
  },
  {
    id: 'BK1003',
    guestName: 'Michael Scott',
    roomNumber: '205',
    roomType: 'Deluxe',
    checkIn: '2026-02-12',
    checkOut: '2026-02-14',
    nights: 2,
    guests: 2,
    status: 'confirmed',
    source: 'Booking.com',
    totalAmount: 45000,
    checkInDisplay: 'Feb 12 – Feb 14',
  },
  ];

function BookingPanel() {
  return (
    <div
      className="flex flex-col"
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #c2c6d6',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        height: '100%',
        minHeight: '600px',
      }}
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
          Bookings for Feb 10 – Feb 14
        </h3>
        <p
          style={{
            fontSize: '12px',
            color: '#424754',
            margin: '4px 0 0 0',
          }}
        >
          5 bookings · 12 total room nights
        </p>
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
              cursor: 'pointer',
              gap: '4px',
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
          padding: '16px',
          gap: '12px',
        }}
      >
        {MOCK_BOOKINGS.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>

      {/* Section 3 — Bottom action button */}
      <div
        style={{
          padding: '16px',
          borderTop: '1px solid #c2c6d6',
          backgroundColor: '#ffffff',
        }}
      >
        <button
          className="flex items-center justify-center w-full"
          style={{
            backgroundColor: '#0058be',
            color: '#ffffff',
            borderRadius: '8px',
            padding: '12px',
            fontSize: '12px',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            gap: '6px',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            add_circle
          </span>
          Create New Booking
        </button>
      </div>
    </div>
  );
}

export { BookingPanel };
