import React, { useState, useContext, useEffect } from 'react';
import { ProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/Product';

interface Props {
  existingProduct?: Product;
}

const ProductForm: React.FC<Props> = ({ existingProduct }) => {
  const { state, dispatch } = useContext(ProductContext);
  const navigate = useNavigate();

  const [ten, setTen] = useState(existingProduct?.ten || '');
  const [danhMuc, setDanhMuc] = useState(existingProduct?.danhMuc || '');
  const [gia, setGia] = useState(existingProduct?.gia || 0);
  const [soLuong, setSoLuong] = useState(existingProduct?.soLuong || 0);
  const [moTa, setMoTa] = useState(existingProduct?.moTa || '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!ten || ten.length < 3) errs.ten = 'Tên sản phẩm bắt buộc và tối thiểu 3 ký tự';
    if (!gia || gia <= 0) errs.gia = 'Giá phải là số dương';
    if (!soLuong || soLuong <= 0 || !Number.isInteger(soLuong)) errs.soLuong = 'Số lượng phải là số nguyên dương';
    if (!danhMuc) errs.danhMuc = 'Danh mục bắt buộc chọn';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (existingProduct) {
      dispatch({
        type: 'UPDATE',
        payload: { id: existingProduct.id, ten, danhMuc: danhMuc as any, gia, soLuong, moTa },
      });
    } else {
      const newId = Math.max(...state.products.map(p => p.id)) + 1;
      dispatch({
        type: 'ADD',
        payload: { id: newId, ten, danhMuc: danhMuc as any, gia, soLuong, moTa },
      });
    }

    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Tên sản phẩm</label>
        <input value={ten} onChange={e => setTen(e.target.value)} />
        {errors.ten && <p style={{ color: 'red' }}>{errors.ten}</p>}
      </div>

      <div>
        <label>Danh mục</label>
        <select value={danhMuc} onChange={e => setDanhMuc(e.target.value)}>
          <option value="">Chọn danh mục</option>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
        {errors.danhMuc && <p style={{ color: 'red' }}>{errors.danhMuc}</p>}
      </div>

      <div>
        <label>Giá</label>
        <input type="number" value={gia} onChange={e => setGia(Number(e.target.value))} />
        {errors.gia && <p style={{ color: 'red' }}>{errors.gia}</p>}
      </div>

      <div>
        <label>Số lượng</label>
        <input type="number" value={soLuong} onChange={e => setSoLuong(Number(e.target.value))} />
        {errors.soLuong && <p style={{ color: 'red' }}>{errors.soLuong}</p>}
      </div>

      <div>
        <label>Mô tả</label>
        <textarea value={moTa} onChange={e => setMoTa(e.target.value)} />
      </div>

      <button type="submit">{existingProduct ? 'Cập nhật' : 'Thêm sản phẩm'}</button>
    </form>
  );
};

export default ProductForm;
