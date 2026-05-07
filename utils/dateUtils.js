/**
 * Parse "YYYY-MM-DD" string to local midnight Date.
 * Never use new Date(isoString) — it parses as UTC.
 */
export function parseLocalDate(dateStr) {}

/**
 * Strip hours/minutes/seconds. Return local midnight Date.
 */
export function toMidnight(date) {}

/**
 * Convert Date to "YYYY-MM-DD" string.
 */
export function toDateKey(date) {}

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
export function generateMonthGrid(year, month) {}

/**
 * Return { monthName: string, year: number } for display.
 * Example: { monthName: "February", year: 2026 }
 */
export function getMonthLabel(date) {}

/**
 * Number of nights between two date strings.
 */
export function calculateNights(checkInStr, checkOutStr) {}

/**
 * Format Date to short string like "Feb 10".
 */
export function formatShortDate(date) {}
