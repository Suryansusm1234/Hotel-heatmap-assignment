import { useAppContext } from '../context/AppContext.jsx';
import SearchBar from './SearchBar/SearchBar.jsx';

const selectStyle = {
  fontSize: '12px',
  padding: '6px 12px',
  borderRadius: '8px',
  backgroundColor: '#f0f3ff',
  border: '1px solid #c2c6d6',
  color: '#111c2d',
  fontWeight: 500,
  cursor: 'pointer',
  outline: 'none',
};

function Navbar() {
  const { state, dispatch } = useAppContext();
  const { filters, bookings } = state;

  const roomTypes = ['all', ...new Set(bookings.map(b => b.roomType))];
  const sources = ['all', ...new Set(bookings.map(b => b.source))];
  const statuses = ['all', 'confirmed', 'checked_in', 'checked_out', 'cancelled'];

  return (
    <nav
      className="sticky top-0 z-50 w-full h-16 flex items-center justify-between px-6"
      style={{
        backgroundColor: '#f9f9ff',
        borderBottom: '1px solid #c2c6d6',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      {/* Left side: brand text */}
      <div className="flex items-center gap-2">
        <span
          className="text-lg font-bold"
          style={{
            color: '#0058be',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          Guestara
        </span>
        <span
          className="text-lg font-semibold"
          style={{
            color: '#0058be',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          Occupancy Calendar
        </span>
      </div>

      {/* Center: SearchBar */}
      <SearchBar />

      {/* Right side: filter dropdowns + icons */}
      <div className="flex items-center gap-3">
        <select
          value={filters.status}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { key: 'status', value: e.target.value } })}
          style={selectStyle}
        >
          {statuses.map(s => (
            <option key={s} value={s}>
              {s === 'all' ? 'All Statuses' : s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </option>
          ))}
        </select>

        <select
          value={filters.roomType}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { key: 'roomType', value: e.target.value } })}
          style={selectStyle}
        >
          {roomTypes.map(t => (
            <option key={t} value={t}>
              {t === 'all' ? 'All Room Types' : t}
            </option>
          ))}
        </select>

        <select
          value={filters.source}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { key: 'source', value: e.target.value } })}
          style={selectStyle}
        >
          {sources.map(s => (
            <option key={s} value={s}>
              {s === 'all' ? 'All Sources' : s}
            </option>
          ))}
        </select>

        <button
          className="w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-not-allowed"
          style={{ backgroundColor: 'transparent' }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = '#dee8ff')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = 'transparent')
          }
        >
          <span
            className="material-symbols-outlined"
            style={{ color: '#3B82F6', fontVariationSettings: "'FILL' 1" }}
          >
            account_circle
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
