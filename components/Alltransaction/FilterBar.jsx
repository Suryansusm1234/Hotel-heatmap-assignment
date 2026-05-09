const sharedSelectStyle = {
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

function FilterBar({ filters, statuses, roomTypes, sources, onFilterChange, resultCount }) {
  return (
    <div
      className="flex items-center gap-4"
      style={{ padding: '16px', borderBottom: '1px solid #c2c6d6' }}
    >
      <span style={{ fontSize: '13px', fontWeight: 600, color: '#424754' }}>Filters:</span>

      <select
        value={filters.status}
        onChange={(e) => onFilterChange('status', e.target.value)}
        style={sharedSelectStyle}
      >
        {statuses.map(s => (
          <option key={s} value={s}>
            {s === 'all' ? 'All Statuses' : s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </option>
        ))}
      </select>

      <select
        value={filters.roomType}
        onChange={(e) => onFilterChange('roomType', e.target.value)}
        style={sharedSelectStyle}
      >
        {roomTypes.map(t => (
          <option key={t} value={t}>
            {t === 'all' ? 'All Room Types' : t}
          </option>
        ))}
      </select>

      <select
        value={filters.source}
        onChange={(e) => onFilterChange('source', e.target.value)}
        style={sharedSelectStyle}
      >
        {sources.map(s => (
          <option key={s} value={s}>
            {s === 'all' ? 'All Sources' : s}
          </option>
        ))}
      </select>

      <span style={{ fontSize: '12px', color: '#727785', marginLeft: 'auto' }}>
        {resultCount} transaction{resultCount !== 1 ? 's' : ''}
      </span>
    </div>
  );
}

export default FilterBar;
