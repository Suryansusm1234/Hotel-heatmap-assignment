const statusColors = {
  confirmed: { bg: '#dcfce7', text: '#166534' },
  checked_in: { bg: '#dbeafe', text: '#1e40af' },
  checked_out: { bg: '#f3f4f6', text: '#4b5563' },
  cancelled: { bg: '#fee2e2', text: '#991b1b' },
  pending: { bg: '#fef9c3', text: '#854d0e' },
};

function StatusBadge({ status }) {
  const colors = statusColors[status] || { bg: '#f0f3ff', text: '#424754' };
  return (
    <span
      style={{
        fontSize: '10px',
        fontWeight: 700,
        padding: '2px 8px',
        borderRadius: '4px',
        textTransform: 'uppercase',
        backgroundColor: colors.bg,
        color: colors.text,
        whiteSpace: 'nowrap',
      }}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}

export default StatusBadge;
