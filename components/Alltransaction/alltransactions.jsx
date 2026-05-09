import { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';
import TransactionTable from './TransactionTable.jsx';
import Pagination from './Pagination.jsx';

const itemsPerPage = 10;

function AllTransactions() {
  const { state } = useAppContext();
  const { bookings, filters } = state;

  const [currentPage, setCurrentPage] = useState(1);

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      if (filters.status !== 'all' && b.status !== filters.status) return false;
      if (filters.roomType !== 'all' && b.roomType !== filters.roomType) return false;
      if (filters.source !== 'all' && b.source !== filters.source) return false;
      return true;
    });
  }, [bookings, filters]);

  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pageItems = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #c2c6d6',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      <TransactionTable pageItems={pageItems} />
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          itemsPerPage={itemsPerPage}
          totalItems={filteredBookings.length}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default AllTransactions;
