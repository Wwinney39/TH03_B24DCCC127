import React, { useState, useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductCard from './ProductCard';
import Pagination from './Pagination';
import Filter from './Filter';
import SearchBar from './SearchBar';

const ProductList: React.FC = () => {
  const { state } = useContext(ProductContext);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  let filteredProducts = state.products.filter(p =>
    p.ten.toLowerCase().includes(search.toLowerCase())
  );

  if (category) filteredProducts = filteredProducts.filter(p => p.danhMuc === category);
  if (minPrice !== '') filteredProducts = filteredProducts.filter(p => p.gia >= minPrice);
  if (maxPrice !== '') filteredProducts = filteredProducts.filter(p => p.gia <= maxPrice);

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <Filter
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />
      <div className="product-list">
        {currentProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <Pagination
        totalItems={filteredProducts.length}
        itemsPerPage={productsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default ProductList;
