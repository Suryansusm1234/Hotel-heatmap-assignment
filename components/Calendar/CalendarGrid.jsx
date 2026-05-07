import { DayCell } from './DayCell.jsx';
import { CalendarHeader } from './CalendarHeader.jsx';

const MOCK_GRID = [
  // Week 1 — padding from January
  { date: new Date(2026, 0, 25), isCurrentMonth: false },
  { date: new Date(2026, 0, 26), isCurrentMonth: false },
  { date: new Date(2026, 0, 27), isCurrentMonth: false },
  { date: new Date(2026, 0, 28), isCurrentMonth: false },
  { date: new Date(2026, 0, 29), isCurrentMonth: false },
  { date: new Date(2026, 0, 30), isCurrentMonth: false },
  { date: new Date(2026, 0, 31), isCurrentMonth: false },
  // Week 2 — Feb 1-7
  { date: new Date(2026, 1, 1), isCurrentMonth: true },
  { date: new Date(2026, 1, 2), isCurrentMonth: true },
  { date: new Date(2026, 1, 3), isCurrentMonth: true },
  { date: new Date(2026, 1, 4), isCurrentMonth: true },
  { date: new Date(2026, 1, 5), isCurrentMonth: true },
  { date: new Date(2026, 1, 6), isCurrentMonth: true },
  { date: new Date(2026, 1, 7), isCurrentMonth: true },
  // Week 3 — Feb 8-14
  { date: new Date(2026, 1, 8), isCurrentMonth: true },
  { date: new Date(2026, 1, 9), isCurrentMonth: true },
  { date: new Date(2026, 1, 10), isCurrentMonth: true },
  { date: new Date(2026, 1, 11), isCurrentMonth: true },
  { date: new Date(2026, 1, 12), isCurrentMonth: true },
  { date: new Date(2026, 1, 13), isCurrentMonth: true },
  { date: new Date(2026, 1, 14), isCurrentMonth: true },
  // Week 4 — Feb 15-21
  { date: new Date(2026, 1, 15), isCurrentMonth: true },
  { date: new Date(2026, 1, 16), isCurrentMonth: true },
  { date: new Date(2026, 1, 17), isCurrentMonth: true },
  { date: new Date(2026, 1, 18), isCurrentMonth: true },
  { date: new Date(2026, 1, 19), isCurrentMonth: true },
  { date: new Date(2026, 1, 20), isCurrentMonth: true },
  { date: new Date(2026, 1, 21), isCurrentMonth: true },
  // Week 5 — Feb 22-28
  { date: new Date(2026, 1, 22), isCurrentMonth: true },
  { date: new Date(2026, 1, 23), isCurrentMonth: true },
  { date: new Date(2026, 1, 24), isCurrentMonth: true },
  { date: new Date(2026, 1, 25), isCurrentMonth: true },
  { date: new Date(2026, 1, 26), isCurrentMonth: true },
  { date: new Date(2026, 1, 27), isCurrentMonth: true },
  { date: new Date(2026, 1, 28), isCurrentMonth: true },
  // Week 6 — padding from March
  { date: new Date(2026, 2, 1), isCurrentMonth: false },
  { date: new Date(2026, 2, 2), isCurrentMonth: false },
  { date: new Date(2026, 2, 3), isCurrentMonth: false },
  { date: new Date(2026, 2, 4), isCurrentMonth: false },
  { date: new Date(2026, 2, 5), isCurrentMonth: false },
  { date: new Date(2026, 2, 6), isCurrentMonth: false },
  { date: new Date(2026, 2, 7), isCurrentMonth: false },
];

const MOCK_OCCUPANCY = {
  '2026-02-01': 0,
  '2026-02-02': 2,
  '2026-02-03': 5,
  '2026-02-04': 7,
  '2026-02-05': 10,
  '2026-02-06': 9,
  '2026-02-07': 6,
  '2026-02-08': 1,
  '2026-02-09': 3,
  '2026-02-10': 8,
  '2026-02-11': 10,
  '2026-02-12': 7,
  '2026-02-13': 4,
  '2026-02-14': 0,
  '2026-02-15': 2,
  '2026-02-16': 6,
  '2026-02-17': 9,
  '2026-02-18': 5,
  '2026-02-19': 3,
  '2026-02-20': 8,
  '2026-02-21': 10,
  '2026-02-22': 1,
  '2026-02-23': 4,
  '2026-02-24': 7,
  '2026-02-25': 9,
  '2026-02-26': 6,
  '2026-02-27': 2,
  '2026-02-28': 0,
};

function getOccupancy(date) {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  return MOCK_OCCUPANCY[key] ?? 0;
}

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function CalendarGrid() {
  const today = new Date();

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #c2c6d6',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      <CalendarHeader />

      {/* Weekday labels */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(7, 1fr)',
          backgroundColor: '#f0f3ff',
          borderBottom: '1px solid #c2c6d6',
        }}
      >
        {WEEKDAYS.map((day, i) => (
          <div
            key={day}
            className="flex items-center justify-center"
            style={{
              padding: '12px 0',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              color: '#424754',
              borderRight: i < 6 ? '1px solid #c2c6d6' : 'none',
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day cells grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(7, 1fr)',
          gridAutoRows: 'minmax(100px, auto)',
          userSelect: 'none',
        }}
      >
        {MOCK_GRID.map((day, index) => {
          const occupancyCount = getOccupancy(day.date);
          const isToday =
            day.date.getDate() === today.getDate() &&
            day.date.getMonth() === today.getMonth() &&
            day.date.getFullYear() === today.getFullYear();

          return (
            <DayCell
              key={index}
              date={day.date}
              occupancyCount={occupancyCount}
              isCurrentMonth={day.isCurrentMonth}
              isSelected={false}
              isToday={isToday}
              onMouseDown={() => {}}
              onMouseEnter={() => {}}
            />
          );
        })}
      </div>
    </div>
  );
}

export { CalendarGrid };
