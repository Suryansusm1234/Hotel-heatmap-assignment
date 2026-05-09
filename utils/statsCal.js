import { parseLocalDate, getOccupancyMap, formatDateToKey, calculateNights } from "./dateUtils.js"
export function revenueStats(bookings,year, month) {
    const monthRevenue = bookings.filter(booking => {
  const checkOut = parseLocalDate(booking.checkOut);
  return (
    booking.status === 'confirmed' &&
    checkOut.getFullYear() === year &&
    checkOut.getMonth() === month
  );
}).reduce((sum, booking) => sum + booking.totalAmount, 0);
    console.log("Revenue for current month:", monthRevenue);
    const prevMonthRevenue = bookings.filter(booking => {
  const checkOut = parseLocalDate(booking.checkOut);
  return (
    booking.status === 'confirmed' &&
    checkOut.getFullYear() === year &&
    checkOut.getMonth() === (month - 1)
  );
}).reduce((sum, booking) => sum + booking.totalAmount, 0);
    console.log("Revenue for previous month:", prevMonthRevenue);
    const perTred = prevMonthRevenue === 0 ? 0 : ((monthRevenue - prevMonthRevenue) / prevMonthRevenue) * 100;
    console.log("Percentage change vs last month:", perTred.toFixed(2) + "%");
    return {
        monthRevenue,
        prevMonthRevenue,
        perTred
    }
}
export function occupancyStats(bookings, year, month) {
  const occupancyMap = getOccupancyMap(bookings);
  const totalRooms = 10;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  let totalOccupied = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const key = formatDateToKey(date);
    totalOccupied += occupancyMap[key] || 0;
  }

  const totalAvailable = totalRooms * daysInMonth;
  const occupancyRate = (totalOccupied / totalAvailable) * 100;
  
  return occupancyRate;
}
export function longeststay(bookings, year, month){
const monthBookings = bookings.filter(booking => {
  const checkOut = parseLocalDate(booking.checkOut);
  return (
    booking.status === 'confirmed' &&
    checkOut.getFullYear() === year &&
    checkOut.getMonth() === month
  );
});

// Step 2 — calculate nights for each and find the longest
let longestStay = null;

monthBookings.forEach(booking => {
  const nights = calculateNights(booking.checkIn, booking.checkOut);
  if (!longestStay || nights > longestStay.nights) {
    longestStay = {
      nights,
      guestName: booking.guestName,
      roomNumber: booking.roomNumber,
    };
  }
});
return longestStay;
}

export function mostbookedRoom(bookings, year, month) {
    const roomCount = {};

    bookings.forEach(booking => {
        const checkIn = parseLocalDate(booking.checkIn);
        if (
            booking.status === 'confirmed' &&
            checkIn.getFullYear() === year &&
            checkIn.getMonth() === month
        ) {
            roomCount[booking.roomNumber] = (roomCount[booking.roomNumber] || 0) + 1;
        }
    });
    // Find the room with the highest booking count
    const mostBookedRoom = Object.keys(roomCount).reduce((a, b) => roomCount[a] > roomCount[b] ? a : b, null);
    return mostBookedRoom;
}