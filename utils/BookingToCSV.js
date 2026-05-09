import { calculateNights } from "./dateUtils";
export function bookingsToCSV(bookings) {
  // header row
  const headers = [
    'Booking ID',
    'Guest Name',
    'Room Number',
    'Room Type',
    'Check In',
    'Check Out',
    'Nights',
    'Guests',
    'Status',
    'Source',
    'Total Amount (INR)',
  ].join(',');

  // data rows
  const rows = bookings.map(booking => {
    const nights = calculateNights(booking.checkIn, booking.checkOut);
    return [
      booking.id,
      booking.guestName,
      booking.roomNumber,
      booking.roomType,
      booking.checkIn,
      booking.checkOut,
      nights,
      booking.guests,
      booking.status,
      booking.source,
      booking.totalAmount,
    ].join(',');
  });

  return [headers, ...rows].join('\n');
}
export function downloadCSV(csvString, filename) {
  const blob = new Blob([csvString], { type: 'text/csv' });
  
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}