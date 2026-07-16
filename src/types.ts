export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  promoPrice: number | null;
  images: string[];
  category: string;
  tags: string[];
  stock: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerCep: string;
  customerCity: string;
  customerState: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  couponCode: string | null;
  paymentMethod: 'pix' | 'card' | 'boleto';
  status: 'Pendente' | 'Pago' | 'Enviado' | 'Entregue';
  createdAt: string;
  paymentDetails?: {
    pixCode?: string;
    pixQrCode?: string;
    cardBrand?: string;
    cardLast4?: string;
    boletoBarcode?: string;
    boletoUrl?: string;
  };
  isPDV?: boolean; // Indicates if order was placed via admin PDV
}

export interface Coupon {
  id: string;
  code: string;
  type: 'fixed' | 'percentage';
  value: number;
  minPurchase: number;
  isActive: boolean;
}

export interface StoreSettings {
  whatsapp: string;
  email: string;
  aboutText: string;
  historyText: string;
  shippingBaseSP: number;
  shippingBaseOthers: number;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  tiktok: string;
}
