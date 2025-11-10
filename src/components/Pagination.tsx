import React from 'react';

interface Props {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const Pagination: React.FC<Props> = ({ totalItems, itemsPerPage, currentPage, setCurrentPage }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{ marginTop: '20px' }}>
      <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
      {pageNumbers.map(num => (
        <button
          key={num}
          onClick={() => setCurrentPage(num)}
          style={{ fontWeight: currentPage === num ? 'bold' : 'normal' }}
        >
          {num}
        </button>
      ))}
      <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
      <p>
        Tổng sản phẩm: {totalItems} | Trang {currentPage} / {totalPages}
      </p>
    </div>
  );
};

export default Pagination;
