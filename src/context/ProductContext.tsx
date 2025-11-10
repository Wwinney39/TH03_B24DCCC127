import React, { createContext, useReducer, ReactNode } from 'react';
import { Product } from '../types/Product';
import { initialProducts } from '../data/initialProducts';

type Action =
  | { type: 'ADD'; payload: Product }
  | { type: 'UPDATE'; payload: Product }
  | { type: 'DELETE'; payload: number };

interface State {
    products: Product[];
}

interface ProductContextType {
  state: State;
  dispatch: React.Dispatch<Action>;
}

export const ProductContext = createContext<ProductContextType>({
  state:{products: []},
  dispatch: () => null
});

const reducer = (state: State, action: Action): State => {
  switch(action.type) {
    case 'ADD':
      return {products:[...state.products, action.payload]};
    case 'UPDATE':
      return {products:state.products.map(p => p.id === action.payload.id ? action.payload : p)};
    case 'DELETE':
      return {products:state.products.filter(p => p.id !== action.payload)};
    default:
      return state;
  }
};

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { products: initialProducts });

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
