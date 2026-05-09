function Pagination({ currentPage, totalPages, startIndex, itemsPerPage, totalItems, onPageChange }) {
  function getPageNumbers() {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  }

  const btnBase = {
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: 600,
    borderRadius: '6px',
    border: '1px solid #c2c6d6',
    cursor: 'pointer',
  };

  return (
    <div
      className="flex items-center justify-between"
      style={{ padding: '12px 16px', borderTop: '1px solid #c2c6d6' }}
    >
      <span style={{ fontSize: '12px', color: '#727785' }}>
        Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems}
      </span>
      <div className="flex items-center" style={{ gap: '4px' }}>
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          style={{
            ...btnBase,
            backgroundColor: currentPage === 1 ? '#f3f4f6' : '#ffffff',
            color: currentPage === 1 ? '#c2c6d6' : '#424754',
          }}
        >
          Prev
        </button>
        {getPageNumbers().map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} style={{ padding: '4px 6px', fontSize: '12px', color: '#727785' }}>...</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              style={{
                ...btnBase,
                borderColor: currentPage === p ? '#0058be' : '#c2c6d6',
                backgroundColor: currentPage === p ? '#0058be' : '#ffffff',
                color: currentPage === p ? '#ffffff' : '#424754',
                minWidth: '32px',
              }}
            >
              {p}
            </button>
          )
        )}
        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          style={{
            ...btnBase,
            backgroundColor: currentPage === totalPages ? '#f3f4f6' : '#ffffff',
            color: currentPage === totalPages ? '#c2c6d6' : '#424754',
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
