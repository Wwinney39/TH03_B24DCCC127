import React from 'react';
import ProductList from '../components/ProductList';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <Link to="/add">Thêm sản phẩm mới</Link>
      <ProductList />
    </div>
  );
};

export default HomePage;
