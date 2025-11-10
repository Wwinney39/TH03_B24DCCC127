import React from 'react';

interface Props {
  category: string;
  setCategory: (cat: string) => void;
  minPrice: number | '';
  setMinPrice: (val: number | '') => void;
  maxPrice: number | '';
  setMaxPrice: (val: number | '') => void;
}

const Filter: React.FC<Props> = ({ category, setCategory, minPrice, setMinPrice, maxPrice, setMaxPrice }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label>Danh mục: </label>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Tất cả</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <label style={{ marginLeft: '10px' }}>Giá từ: </label>
      <input type="number" value={minPrice} onChange={e => setMinPrice(Number(e.target.value) || '')} />

      <label style={{ marginLeft: '10px' }}>đến: </label>
      <input type="number" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value) || '')} />
    </div>
  );
};

export default Filter;
