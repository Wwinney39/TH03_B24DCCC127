import React, { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const { state, dispatch } = useContext(ProductContext);
  const navigate = useNavigate();
  const product = state.products.find(p => p.id === Number(id));

  if (!product) return <p>Sản phẩm không tồn tại</p>;

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE', payload: product.id });
      navigate('/');
    }
  };

  return (
    <div>
      <h1>{product.ten}</h1>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      <Link to={`/edit/${product.id}`}>Chỉnh sửa</Link>
      <button onClick={handleDelete} style={{ marginLeft: '10px' }}>Xóa</button>
    </div>
  );
};

export default ProductDetailPage;
