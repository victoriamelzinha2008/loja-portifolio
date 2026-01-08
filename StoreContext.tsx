
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Sale, PaymentMethod } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

interface StoreContextType {
  products: Product[];
  sales: Sale[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  registerSale: (productId: string, quantity: number, method: PaymentMethod, customer: string, orderDate: Date, pickupDate: Date) => void;
  getLowStockProducts: () => Product[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('essencia_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem('essencia_sales');
    if (!saved) return [];
    try {
      return JSON.parse(saved).map((s: any) => ({
        ...s,
        date: new Date(s.date),
        orderDate: new Date(s.orderDate || s.date),
        pickupDate: new Date(s.pickupDate || s.date)
      }));
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('essencia_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('essencia_sales', JSON.stringify(sales));
  }, [sales]);

  const addProduct = (p: Omit<Product, 'id'>) => {
    const newProduct = { ...p, id: Math.random().toString(36).substr(2, 9) };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (updated: Product) => {
    setProducts(products.map(p => p.id === updated.id ? updated : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const registerSale = (productId: string, quantity: number, method: PaymentMethod, customer: string, orderDate: Date, pickupDate: Date) => {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock < quantity) return;

    const updatedProducts = products.map(p => 
      p.id === productId ? { ...p, stock: p.stock - quantity } : p
    );
    setProducts(updatedProducts);

    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9),
      productId,
      productName: product.name,
      quantity,
      totalPrice: product.price * quantity,
      paymentMethod: method,
      customerName: customer || 'Consumidor Final',
      date: new Date(),
      orderDate,
      pickupDate
    };
    setSales([...sales, newSale]);
  };

  const getLowStockProducts = () => products.filter(p => p.stock <= 5);

  return (
    <StoreContext.Provider value={{ 
      products, sales, addProduct, updateProduct, deleteProduct, registerSale, getLowStockProducts 
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
