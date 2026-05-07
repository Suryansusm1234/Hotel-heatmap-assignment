const LEGEND_ENTRIES = [
  { label: '0', color: '#ffffff', bordered: true },
  { label: '1-3', color: '#93c5fd' },
  { label: '4-5', color: '#f97316' },
  { label: '6-7', color: '#f87171' },
  { label: '8-9', color: '#dc2626' },
  { label: '10', color: '#7f1d1d' },
];

function HeatmapLegend() {
  return (
    <div className="flex items-center" style={{ gap: '12px' }}>
      {LEGEND_ENTRIES.map((entry) => (
        <div key={entry.label} className="flex items-center" style={{ gap: '4px' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              backgroundColor: entry.color,
              border: entry.bordered ? '1px solid #c2c6d6' : 'none',
            }}
          />
          <span
            style={{
              fontSize: '11px',
              color: '#424754',
            }}
          >
            {entry.label}
          </span>
        </div>
      ))}
      <span style={{ fontSize: '11px', color: '#727785' }}>rooms</span>
    </div>
  );
}

export { HeatmapLegend };
