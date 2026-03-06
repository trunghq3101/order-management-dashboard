export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled";
export type CustomerType = "regular" | "vip";
export type PaymentMethod = "credit_card" | "bank_transfer";

export interface LineItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface ShippingDetails {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  carrier: string;
  trackingNumber: string | null;
  estimatedDelivery: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  type: CustomerType;
}

export interface Payment {
  method: PaymentMethod;
  last4?: string;
  bankName?: string;
}

export interface Order {
  id: string;
  customer: Customer;
  status: OrderStatus;
  items: LineItem[];
  shipping: ShippingDetails;
  payment: Payment;
  subtotal: number;
  discount: number;
  total: number;
  createdAt: string;
}
