export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  pricePerHour: number;
  pricePerDay: number;
  pricePerWeek: number;
  quantityAvailable: number;
  attributes: ProductAttribute[];
  isPublished: boolean;
}

export interface ProductAttribute {
  name: string;
  value: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  rentalStart: Date;
  rentalEnd: Date;
  rentalType: 'hourly' | 'daily' | 'weekly';
}

export interface Quotation {
  id: string;
  items: CartItem[];
  status: 'draft' | 'sent' | 'confirmed';
  totalAmount: number;
  createdAt: Date;
  customerId: string;
}

export interface RentalOrder {
  id: string;
  quotationId: string;
  items: CartItem[];
  status: 'confirmed' | 'picked_up' | 'in_progress' | 'returned' | 'completed';
  totalAmount: number;
  paidAmount: number;
  securityDeposit: number;
  pickupDate: Date;
  returnDate: Date;
  createdAt: Date;
  customerId: string;
  vendorId: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  amount: number;
  tax: number;
  totalAmount: number;
  status: 'draft' | 'sent' | 'paid' | 'partial';
  createdAt: Date;
  dueDate: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  companyName?: string;
  gstin?: string;
  role: 'customer' | 'vendor' | 'admin';
}
