import Navbar from '../components/navbar.jsx';
import StatsStrip from '../components/StatsStrip.jsx';
import { CalendarGrid } from '../components/Calendar/CalendarGrid.jsx';
import { BookingPanel } from '../components/BookingPanel/BookingPanel.jsx';
import AllTransactions from '../components/Alltransaction/alltransactions.jsx'

const App = () => {
  return (
    <>
      <Navbar />
      <div className="p-6" style={{ backgroundColor: '#f9f9ff', minHeight: 'calc(100vh - 64px)' }}>
        <StatsStrip />
        <div className="mt-4  grid-cols-[2fr_1fr] grid gap-4" style={{ height: 'calc(100% - 80px)' }}>
          <CalendarGrid />
          <BookingPanel />
        </div>
        <div className='mt-4'>
           <AllTransactions />
        </div>
       
      </div>
    </>
  );
};

export default App;
