import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

function SkeletonScreen() {
  return (
    <SkeletonTheme baseColor="#e7eeff" highlightColor="#f0f3ff">
      <div style={{ minHeight: '100vh', backgroundColor: '#f9f9ff' }}>
        {/* Navbar skeleton */}
        <div
          style={{
            height: '64px',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #c2c6d6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Skeleton width={100} height={20} borderRadius={8} />
            <Skeleton width={160} height={20} borderRadius={8} />
          </div>
          <Skeleton width={320} height={38} borderRadius={9999} />
        </div>

        {/* Stats strip skeleton */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            padding: '16px',
          }}
        >
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #c2c6d6',
                borderRadius: '8px',
                padding: '24px',
              }}
            >
              <Skeleton width={100} height={12} borderRadius={4} />
              <div style={{ marginTop: '12px' }}>
                <Skeleton width={140} height={32} borderRadius={4} />
              </div>
              <div style={{ marginTop: '12px' }}>
                <Skeleton width={120} height={12} borderRadius={4} />
              </div>
            </div>
          ))}
        </div>

        {/* Main body skeleton — two columns */}
        <div style={{ display: 'flex', gap: '16px', padding: '0 16px 16px 16px' }}>
          {/* Calendar skeleton — 65% */}
          <div
            style={{
              width: '65%',
              backgroundColor: '#ffffff',
              border: '1px solid #c2c6d6',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            {/* Calendar header */}
            <div
              style={{
                padding: '16px',
                borderBottom: '1px solid #c2c6d6',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Skeleton width={160} height={24} borderRadius={4} />
                <Skeleton width={80} height={32} borderRadius={8} />
                <Skeleton width={60} height={32} borderRadius={8} />
              </div>
              <Skeleton width={200} height={16} borderRadius={4} />
            </div>

            {/* Weekday labels row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                backgroundColor: '#f0f3ff',
                borderBottom: '1px solid #c2c6d6',
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} style={{ padding: '12px', display: 'flex', justifyContent: 'center' }}>
                  <Skeleton width={32} height={12} borderRadius={4} />
                </div>
              ))}
            </div>

            {/* Calendar grid — 6 rows of 7 cells */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
              {Array.from({ length: 42 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    minHeight: '100px',
                    borderRight: '1px solid #c2c6d6',
                    borderBottom: '1px solid #c2c6d6',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Skeleton width={24} height={20} borderRadius={4} />
                  <Skeleton width={60} height={12} borderRadius={4} />
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar skeleton — 35% */}
          <div
            style={{
              width: '35%',
              backgroundColor: '#ffffff',
              border: '1px solid #c2c6d6',
              borderRadius: '8px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {/* Panel header */}
            <div style={{ borderBottom: '1px solid #c2c6d6', paddingBottom: '16px' }}>
              <Skeleton width={240} height={24} borderRadius={4} />
              <div style={{ marginTop: '8px' }}>
                <Skeleton width={160} height={14} borderRadius={4} />
              </div>
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <Skeleton width={80} height={32} borderRadius={8} />
                <Skeleton width={100} height={32} borderRadius={8} />
              </div>
            </div>

            {/* Booking cards */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  border: '1px solid #c2c6d6',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <Skeleton width={140} height={16} borderRadius={4} />
                  <Skeleton width={70} height={20} borderRadius={9999} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <Skeleton width="100%" height={12} borderRadius={4} />
                  <Skeleton width="100%" height={12} borderRadius={4} />
                  <Skeleton width="100%" height={12} borderRadius={4} />
                  <Skeleton width="100%" height={12} borderRadius={4} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}

export default SkeletonScreen;
