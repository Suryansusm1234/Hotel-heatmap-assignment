import { formatDateToKey } from '../../utils/dateUtils.js';

const HEATMAP = {
  0:  { bg: '#ffffff', text: '#727785' },
  1:  { bg: '#dbeafe', text: '#1e40af' },
  2:  { bg: '#bfdbfe', text: '#1e40af' },
  3:  { bg: '#93c5fd', text: '#1e3a8a' },
  4:  { bg: '#fb923c', text: '#7c2d12' },
  5:  { bg: '#f97316', text: '#7c2d12' },
  6:  { bg: '#fca5a5', text: '#7f1d1d' },
  7:  { bg: '#f87171', text: '#7f1d1d' },
  8:  { bg: '#ef4444', text: '#ffffff' },
  9:  { bg: '#dc2626', text: '#ffffff' },
  10: { bg: '#7f1d1d', text: '#ffffff' },
};

function getHeatmapLevel(percentage) {
  if (percentage === 0) return 0;
  if (percentage <= 20) return 2;
  if (percentage <= 40) return 4;
  if (percentage <= 60) return 6;
  if (percentage <= 80) return 8;
  return 10;
}

function DayCell({ date, occupancyCount, totalRooms, isCurrentMonth, isSelected, isToday, onMouseDown }) {
  const percentage = totalRooms > 0 ? (occupancyCount / totalRooms) * 100 : 0;
  const level = getHeatmapLevel(percentage);
  const colors = isCurrentMonth ? HEATMAP[level] : null;
  const bgColor = isCurrentMonth ? colors.bg : '#cfdaf2';
  const textColor = isCurrentMonth ? colors.text : '#727785';

  return (
    <div
      className="relative"
      data-date={formatDateToKey(date)}
      style={{
        minHeight: '100px',
        backgroundColor: bgColor,
        borderRight: '1px solid #c2c6d6',
        borderBottom: '1px solid #c2c6d6',
        color: textColor,
        userSelect: 'none',
        padding: '8px',
        cursor: 'pointer',
        opacity: isCurrentMonth ? 1 : 0.6,
      }}
      onMouseDown={()=>onMouseDown(date)}
    >
      {/* Date number */}
      <div className="flex items-center gap-1">
        {isToday && isCurrentMonth ? (
          <div
            className="flex items-center justify-center"
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '50%',
              backgroundColor: '#0058be',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            {date.getDate()}
          </div>
        ) : (
          <span style={{ fontSize: '12px', fontWeight: 600 }}>
            {date.getDate()}
          </span>
        )}
      </div>

      {/* Occupancy label */}
      {isCurrentMonth && (
        <div
          style={{
            fontSize: '10px',
            fontWeight: 600,
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            color: colors.text,
          }}
        >
          {occupancyCount}/{totalRooms} Rooms
        </div>
      )}

      {/* Selection overlay */}
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            pointerEvents: 'none',
            backgroundColor: 'rgba(0, 88, 190, 0.2)',
            boxShadow: 'inset 0 0 0 2px #0058be',
          }}
        />
      )}
    </div>
  );
}

export { DayCell };
