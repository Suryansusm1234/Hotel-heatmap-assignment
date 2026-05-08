/**
 * Parse "YYYY-MM-DD" string to local midnight Date.
 * Never use new Date(isoString) — it parses as UTC.
 */
export function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day); 
}

/**
 * Strip hours/minutes/seconds. Return local midnight Date.
 */
export function toMidnight(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**

/**
 * True if two Dates are the same calendar day.
 */
export function isSameDay(a, b) {}

/**
 * True if date a is strictly before date b, ignoring time.
 */
export function isBeforeDay(a, b) {}

/**
 * True if date falls within [start, end] inclusive.
 */
export function isInRange(date, start, end) {}

/**
 * Add n days to a Date. Return new Date, do not mutate.
 */
export function addDays(date, n) {}

/**
 * Generate calendar grid for given year and month (0-indexed).
 * Returns array of { date: Date, isCurrentMonth: boolean }.
 * Length always multiple of 7. Week starts Sunday.
 * Pads with prev/next month days to form a complete rectangle.
 */
export function generateMonthGrid(year, month) {
  const firstDayWeekday = new Date(year, month, 1).getDay();
  const lastDatePrevMonth = new Date(year, month, 0).getDate();
  const lastDateThisMonth = new Date(year, month + 1, 0).getDate();

  const grid = [];

  const startDay = lastDatePrevMonth - firstDayWeekday + 1;
  for (let i = 0; i < firstDayWeekday; i++) {
    grid.push({
      date: new Date(year, month - 1, startDay + i),
      isCurrentMonth: false,
    });
  }

  for (let i = 1; i <= lastDateThisMonth; i++) {
    grid.push({
      date: new Date(year, month, i),
      isCurrentMonth: true,
    });
  }

  const remainingCells = 42 - grid.length;
  for (let i = 1; i <= remainingCells; i++) {
    grid.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false,
    });
  }

  return grid;
}

/**
 * Return { monthName: string, year: number } for display.
 * Example: { monthName: "February", year: 2026 }
 */
export function getMonthLabel(date) {
  console.log(date, typeof date);
  
  const monthName = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();
  return {
    monthName,
    year
  };
}

/**
 * Number of nights between two date strings.
 */
export function calculateNights(checkInStr, checkOutStr) {}

/**
 * Format Date to short string like "Feb 10".
 */
export function formatShortDate(date) {}
export function formatDateToKey(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  
  
  return `${year}-${month}-${day}`;
}
export function getOccupancyMap(bookings) {
  const occupancy = {};

  // Only count confirmed bookings
  const confirmed = bookings.filter(b => b.status === 'confirmed');

  confirmed.forEach(booking => {
    let current = new Date(booking.checkIn);
    const end = new Date(booking.checkOut);

    // Loop through every night of the stay
    // We use < end because they don't occupy the room on checkout day
    while (current < end) {
      const dateKey = formatDateToKey(current); // e.g., "2026-02-01"
      
      // Increment the count for this date
      occupancy[dateKey] = (occupancy[dateKey] || 0) + 1;

      // Move to the next day
      current.setDate(current.getDate() + 1);
    }
  });

  return occupancy;
}
