import TransactionRow from './TransactionRow.jsx';

const headers = ['Guest Name', 'Room', 'Room Type', 'Check-in', 'Check-out', 'Nights', 'Status', 'Source', 'Amount', 'Guests'];

const thStyle = {
  padding: '10px 12px',
  textAlign: 'left',
  fontSize: '11px',
  fontWeight: 600,
  color: '#727785',
  letterSpacing: '0.03em',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
};

function TransactionTable({ pageItems }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f9f9ff', borderBottom: '1px solid #c2c6d6' }}>
            {headers.map(h => (
              <th key={h} style={thStyle}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageItems.length === 0 ? (
            <tr>
              <td colSpan={10} style={{ padding: '40px 16px', textAlign: 'center', color: '#727785', fontSize: '14px' }}>
                No transactions match the applied filters
              </td>
            </tr>
          ) : (
            pageItems.map((b, i) => (
              <TransactionRow key={b.id} booking={b} index={i} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
