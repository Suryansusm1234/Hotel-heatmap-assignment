import { useAppContext } from "../context/AppContext";
import { revenueStats, occupancyStats, longeststay, mostbookedRoom } from "../utils/statsCal";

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
  const { state } = useAppContext();
  const year = state.currentMonth.getFullYear();
  const month = state.currentMonth.getMonth();

  const rev = revenueStats(state.bookings, year, month);
  const occRate = occupancyStats(state.bookings, year, month);
  const longStay = longeststay(state.bookings, year, month);
  const topRoom = mostbookedRoom(state.bookings, year, month);

  const revFormatted = '₹' + rev.monthRevenue.toLocaleString('en-IN');
  const revTrendIcon = rev.perTred > 0 ? 'trending_up' : rev.perTred < 0 ? 'trending_down' : 'remove';
  const revTrendColor = rev.perTred > 0 ? '#166534' : rev.perTred < 0 ? '#991b1b' : '#424754';
  const revTrendLabel = rev.perTred === 0
    ? 'No change vs last month'
    : `${Math.abs(rev.perTred).toFixed(1)}% ${rev.perTred > 0 ? 'vs last month' : 'vs last month'}`;

  const cards = [
    {
      label: 'Total Revenue',
      icon: 'payments',
      value: revFormatted,
      trend: {
        icon: revTrendIcon,
        label: revTrendLabel,
        color: revTrendColor,
      },
    },
    {
      label: 'Avg Occupancy',
      icon: 'bedroom_parent',
      value: occRate.toFixed(1) + '%',
      trend: {
        icon: 'remove',
        label: 'Stable performance',
        color: '#424754',
      },
    },
    {
      label: 'Longest Stay',
      icon: 'event_repeat',
      value: longStay ? `${longStay.nights} Nights` : '—',
      trend: {
        icon: 'person',
        label: longStay ? `Guest: ${longStay.guestName}` : 'No bookings',
        color: '#424754',
      },
    },
    {
      label: 'Most Booked Room',
      icon: 'star',
      value: topRoom ? `Room ${topRoom}` : '—',
      trend: {
        icon: 'visibility',
        label: topRoom ? 'High demand this month' : 'No bookings',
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
