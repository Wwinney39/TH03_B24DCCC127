import React from 'react';

interface Props {
  search: string;
  setSearch: (val: string) => void;
}

const SearchBar: React.FC<Props> = ({ search, setSearch }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Tìm kiếm sản phẩm..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
