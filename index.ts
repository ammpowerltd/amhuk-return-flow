export type PageKey =
  | 'dashboard'
  | 'returns'
  | 'exchanges'
  | 'pickups'
  | 'refunds'
  | 'customer-portal'
  | 'shopify'
  | 'analytics'
  | 'settings'
  | 'profile';

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerName: string;
  mobile: string;
  email: string;
  trackingId: string;
  product: string;
  sku: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'pickup_scheduled' | 'refund_completed';
  date: string;
  time: string;
  amount: number;
  refundAmount: number;
  paymentStatus: 'Paid' | 'Refunded' | 'Pending';
  paymentMethod: string;
  image?: string;
}

export interface ExchangeRequest {
  id: string;
  orderId: string;
  customerName: string;
  mobile: string;
  product: string;
  sku: string;
  currentSize: string;
  newSize: string;
  currentColor: string;
  newColor: string;
  reason: string;
  notes: string;
  status: 'pending' | 'approved' | 'rejected' | 'pickup_scheduled' | 'exchange_completed';
  date: string;
  time: string;
  orderAmount: number;
  paymentStatus: 'Paid' | 'Pending';
  paymentMethod: string;
  orderDate: string;
  image?: string;
}

export interface PickupEntry {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  courier: string;
  awb: string;
  scheduledDate: string;
  status: 'scheduled' | 'in_transit' | 'picked_up' | 'failed' | 'reattempt';
  attempts: number;
}

export interface RefundEntry {
  id: string;
  orderId: string;
  customerName: string;
  amount: number;
  method: 'UPI' | 'Bank Transfer' | 'Wallet' | 'Original Payment';
  upiId?: string;
  bankDetails?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  initiatedDate: string;
  completedDate?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}
