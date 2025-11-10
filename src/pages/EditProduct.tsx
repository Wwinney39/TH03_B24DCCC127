import React, { useContext } from 'react';
import ProductForm from '../components/ProductForm';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const EditProductPage: React.FC = () => {
  const { id } = useParams();
  const { state } = useContext(ProductContext);
  const navigate = useNavigate();
  const product = state.products.find(p => p.id === Number(id));

  if (!product) {
    navigate('/');
    return null;
  }

  return (
    <div>
      <h1>Chỉnh sửa sản phẩm</h1>
      <ProductForm existingProduct={product} />
    </div>
  );
};

export default EditProductPage;
