import { HeatmapLegend } from './HeatmapLegend.jsx';

function CalendarHeader() {
  return (
    <div
      className="flex items-center justify-between"
      style={{
        padding: '16px',
        borderBottom: '1px solid #c2c6d6',
      }}
    >
      {/* Left side */}
      <div className="flex items-center" style={{ gap: '12px' }}>
        <h2
          style={{
            fontSize: '18px',
            fontWeight: 600,
            color: '#111c2d',
            margin: 0,
          }}
        >
          February 2026
        </h2>

        {/* Prev/Next grouped buttons */}
        <div className="flex items-center" style={{ border: '1px solid #c2c6d6', borderRadius: '8px', overflow: 'hidden' }}>
          <button
            className="flex items-center justify-center"
            style={{
              width: '32px',
              height: '32px',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              borderRight: '1px solid #c2c6d6',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#424754' }}>
              chevron_left
            </span>
          </button>
          <button
            className="flex items-center justify-center"
            style={{
              width: '32px',
              height: '32px',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#424754' }}>
              chevron_right
            </span>
          </button>
        </div>

        {/* Today button */}
        <button
          className="flex items-center justify-center"
          style={{
            fontSize: '12px',
            fontWeight: 600,
            padding: '6px 16px',
            borderRadius: '8px',
            border: '1px solid #c2c6d6',
            backgroundColor: 'transparent',
            color: '#424754',
            cursor: 'pointer',
          }}
        >
          Today
        </button>
      </div>

      {/* Right side */}
      <HeatmapLegend />
    </div>
  );
}

export { CalendarHeader };
