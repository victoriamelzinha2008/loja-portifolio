
export type Category = 'Sabonetes' | 'Cremes' | 'Óleos Essenciais' | 'Acessórios' | 'Outros';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  stock: number;
}

export type PaymentMethod = 'Pix' | 'Cartão' | 'Dinheiro';

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  paymentMethod: PaymentMethod;
  customerName: string;
  date: Date;
  orderDate: Date;
  pickupDate: Date;
}
