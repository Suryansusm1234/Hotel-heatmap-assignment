import { useState } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';
import { searchBookings } from '../../utils/dateUtils.js';
import SearchCard from './SearchCard.jsx';

function SearchBar() {
  const { state } = useAppContext();
  const [query, setQuery] = useState('');

  const results = query ? searchBookings(state.bookings, query) : [];

  function clearSearch() {
    setQuery('');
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
            ) : (
              results.map((booking, i) => (
                <div key={booking.id}>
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
