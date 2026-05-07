function StatCard({ label, icon, value, trend }) {
  return (
    <div
      className="flex-1 px-6 py-6"
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #c2c6d6',
        borderRadius: '10px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      {/* Top row: label + icon */}
      <div className="flex items-center justify-between mb-2">
        <span
          className="uppercase"
          style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            color: '#424754',
          }}
        >
          {label}
        </span>
        <span
          className="material-symbols-outlined"
          style={{ color: '#0058be', fontSize: '20px' }}
        >
          {icon}
        </span>
      </div>

      {/* Value */}
      <div
        className="font-semibold"
        style={{
          fontSize: '24px',
          lineHeight: '32px',
          color: '#111c2d',
        }}
      >
        {value}
      </div>

      {/* Trend line */}
      <div className="flex items-center gap-1 mt-2">
        <span
          className="material-symbols-outlined"
          style={{ fontSize: '14px', color: trend.color }}
        >
          {trend.icon}
        </span>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 500,
            color: trend.color,
          }}
        >
          {trend.label}
        </span>
      </div>
    </div>
  );
}

export default function StatsStrip() {
  const cards = [
    {
      label: 'Total Revenue',
      icon: 'payments',
      value: '₹1,42,850',
      trend: {
        icon: 'trending_up',
        label: '12.5% vs last month',
        color: '#166534',
      },
    },
    {
      label: 'Avg Occupancy',
      icon: 'bedroom_parent',
      value: '84.2%',
      trend: {
        icon: 'remove',
        label: 'Stable performance',
        color: '#424754',
      },
    },
    {
      label: 'Longest Stay',
      icon: 'event_repeat',
      value: '14 Nights',
      trend: {
        icon: 'person',
        label: 'Guest: Sarah Jenkins',
        color: '#424754',
      },
    },
    {
      label: 'Most Booked Room',
      icon: 'star',
      value: 'Suite 402',
      trend: {
        icon: 'visibility',
        label: 'High demand this week',
        color: '#0058be',
      },
    },
  ];

  return (
    <div className="flex gap-4 px-4 pb-4" style={{ backgroundColor: '#f9f9ff' }}>
      {cards.map((card) => (
        <StatCard
          key={card.label}
          label={card.label}
          icon={card.icon}
          value={card.value}
          trend={card.trend}
        />
      ))}
    </div>
  );
}
