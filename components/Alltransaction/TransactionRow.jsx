import { parseLocalDate, formatShortDate, calculateNights } from '../../utils/dateUtils.js';
import StatusBadge from './StatusBadge.jsx';

const cellStyle = {
  padding: '10px 12px',
  color: '#424754',
  whiteSpace: 'nowrap',
};

function TransactionRow({ booking, index }) {
  const nights = calculateNights(booking.checkIn, booking.checkOut);
  const amount = Number(booking.totalAmount).toLocaleString('en-IN');

  return (
    <tr
      style={{
        borderBottom: '1px solid #f0f3ff',
        backgroundColor: index % 2 === 0 ? '#ffffff' : '#fafbff',
      }}
    >
      <td style={{ ...cellStyle, fontWeight: 500, color: '#111c2d' }}>
        {booking.guestName}
      </td>
      <td style={cellStyle}>
        {booking.roomNumber}
      </td>
      <td style={cellStyle}>
        {booking.roomType}
      </td>
      <td style={cellStyle}>
        {formatShortDate(parseLocalDate(booking.checkIn))}
      </td>
      <td style={cellStyle}>
        {formatShortDate(parseLocalDate(booking.checkOut))}
      </td>
      <td style={cellStyle}>
        {nights}
      </td>
      <td style={{ padding: '10px 12px' }}>
        <StatusBadge status={booking.status} />
      </td>
      <td style={cellStyle}>
        {booking.source}
      </td>
      <td style={cellStyle}>
        ₹{amount}
      </td>
      <td style={cellStyle}>
        {booking.guests}
      </td>
    </tr>
  );
}

export default TransactionRow;
