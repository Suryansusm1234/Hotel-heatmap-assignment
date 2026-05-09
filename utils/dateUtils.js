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
export function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

/**
 * True if date a is strictly before date b, ignoring time.
 */
export function isBeforeDay(a, b) {
  const _a = toMidnight(a);
  const _b = toMidnight(b);
  return _a < _b;
}

/**
 * True if date falls within [start, end] inclusive.
 * 
 */

export function isInRange(date, start, end) {
  // strip the time from all three dates to compare only the day
  const d = toMidnight(date);
  const s = toMidnight(start);
  const e = toMidnight(end);
  
  // date is in range if it is on or after start AND on or before end
  return d >= s && d <= e;
}
/**
 * Add n days to a Date. Return new Date, do not mutate.
 */
export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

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
  
  const monthName = date.toLocaleString('default', { month: "short" });
  const year = date.getFullYear();
  return {
    monthName,
    year
  };
}

/**
 * Number of nights between two date strings.
 */
export function calculateNights(checkInStr, checkOutStr) {
  const checkIn = parseLocalDate(checkInStr);
  const checkOut = parseLocalDate(checkOutStr);
  return Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24));
}
/**
 * Format Date to short string like "Feb 10".
 */
export function formatShortDate(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}


export function formatDateToKey(dateObj) {
  
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  
  
  return `${year}-${month}-${day}`;
}



export function getOccupancyMap(bookings, roomType = 'all') {
  const occupancy = {};

  const filtered = bookings.filter(b => b.status === 'confirmed' || b.status === 'checked_in');

  filtered.forEach(booking => {
    if (roomType !== 'all' && booking.roomType !== roomType) return;

    let current = new Date(booking.checkIn);
    const end = new Date(booking.checkOut);

    while (current < end) {
      const dateKey = formatDateToKey(current);
      occupancy[dateKey] = (occupancy[dateKey] || 0) + 1;
      current.setDate(current.getDate() + 1);
    }
  });

  return occupancy;
}

export function getUniqueRoomCount(bookings, roomType = 'all') {
  const filtered = roomType !== 'all'
    ? bookings.filter(b => b.roomType === roomType)
    : bookings;
  return new Set(filtered.map(b => b.roomNumber)).size;
}

export function getBookingsInRange(bookings, rangeStart, rangeEnd) {
  return bookings.filter(booking => {
    const checkIn = parseLocalDate(booking.checkIn);
    const checkOut = parseLocalDate(booking.checkOut);
    return checkIn < addDays(rangeEnd, 1) && checkOut > rangeStart;
  });
}
export function searchBookings(bookings, query) {
  const lowerQuery = query.toLowerCase();
  return bookings.filter(booking => {
    const guestName = booking.guestName.toLowerCase();
    const roomNumber = String(booking.roomNumber).toLowerCase();
    return guestName.includes(lowerQuery) || roomNumber.includes(lowerQuery);
  });
}
