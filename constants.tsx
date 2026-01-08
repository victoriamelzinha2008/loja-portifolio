
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sabonete de Lavanda e Argila',
    description: 'Sabonete artesanal relaxante com propriedades calmantes da lavanda e desintoxicantes da argila roxa.',
    price: 25.90,
    category: 'Sabonetes',
    image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&q=80&w=600',
    stock: 15
  },
  {
    id: '2',
    name: 'Óleo Essencial de Eucalipto',
    description: 'Óleo 100% puro para alívio respiratório, foco e purificação do ambiente.',
    price: 45.00,
    category: 'Óleos Essenciais',
    image: 'https://images.unsplash.com/photo-1611082231242-2c6d48601662?auto=format&fit=crop&q=80&w=600',
    stock: 8
  },
  {
    id: '3',
    name: 'Creme Hidratante de Calêndula',
    description: 'Fórmula ultra-hidratante e suave para peles sensíveis, enriquecida com extratos botânicos.',
    price: 38.50,
    category: 'Cremes',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600',
    stock: 12
  },
  {
    id: '4',
    name: 'Kit Spa em Casa',
    description: 'Um conjunto completo com sabonete esfoliante, vela aromática e esponja natural.',
    price: 120.00,
    category: 'Acessórios',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600',
    stock: 5
  }
];

export const APP_THEME = {
  colors: {
    primary: '#7DAA92', // Muted Sage Green
    secondary: '#EAE7D6', // Soft Beige
    accent: '#D4A373', // Earthy Tan
    white: '#FFFFFF',
    text: '#2D3A3A'
  }
};
