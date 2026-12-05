export type UserRole = 'retailer' | 'distributor';

export type ProductCategory =
  | 'Beverages'
  | 'Snacks'
  | 'Dairy'
  | 'Rice & Grains'
  | 'Personal Care'
  | 'Household Essentials'
  | 'Cooking Essentials';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type ExpiryBucket = 'Expired' | 'Within 7 Days' | 'Within 30 Days' | 'Safe';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type DemandClassification =
  | 'Fast Moving'
  | 'Slow Moving'
  | 'High Demand'
  | 'Low Demand';

export interface RetailerProduct {
  id: string;
  name: string;
  bnName?: string;
  brand: string;
  category: ProductCategory;
  sku: string;
  batchNumber: string;
  purchasePrice: number;
  sellingPrice: number;
  currentStock: number;
  minStockLevel: number;
  unit: string;
  expiryDate: string; // YYYY-MM-DD
  weeklyUnitsSold: number;
  demandClass: DemandClassification;
  discountPercent?: number;
  removedExpired?: boolean;
}

export interface SaleTransaction {
  id: string;
  date: string; // ISO string
  timeLabel: string;
  productId: string;
  productName: string;
  category: ProductCategory;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  customerName?: string;
  paymentMethod: 'Cash' | 'bKash' | 'Nagad' | 'Credit (Baki)';
}

export interface Distributor {
  id: string;
  name: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  area: string;
  categories: ProductCategory[];
  connectionStatus: 'Connected' | 'Verified Partner' | 'Pending';
  rating: number;
  deliveryTime: string;
  minOrderValue: number;
  totalOrdersPlaced: number;
}

export interface DistributorProduct {
  id: string;
  distributorId: string;
  name: string;
  brand: string;
  category: ProductCategory;
  sku: string;
  batchNumber: string;
  purchasePrice: number;
  wholesalePrice: number;
  mrp: number;
  availableQuantity: number;
  minStockThreshold: number;
  unit: string;
  packSize: string;
  expiryDate: string;
  monthlyUnitsSold: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  unit: string;
}

export interface Order {
  id: string;
  retailerId: string;
  retailerName: string;
  retailerShop: string;
  retailerPhone: string;
  retailerAddress: string;
  distributorId: string;
  distributorName: string;
  items: OrderItem[];
  totalValue: number;
  orderDate: string;
  expectedDelivery: string;
  status: OrderStatus;
  paymentTerm: 'Cash on Delivery' | '7-Day Credit' | 'bKash Business';
  notes?: string;
}

export interface CustomerPurchaseRecord {
  id: string;
  date: string;
  itemsSummary: string;
  amount: number;
  paid: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  notes: string;
  outstandingBalance: number;
  totalPurchases: number;
  lastVisit: string;
  purchaseHistory: CustomerPurchaseRecord[];
}

export interface RetailerProfile {
  id: string;
  shopName: string;
  ownerName: string;
  phone: string;
  address: string;
  area: string;
  connectedDate: string;
  totalOrders: number;
  totalPurchases: number;
  accountStatus: 'Active' | 'Preferred' | 'Review';
  creditLimit: number;
}

export interface StockMovement {
  id: string;
  date: string;
  productId: string;
  productName: string;
  sku: string;
  type: 'Incoming' | 'Outgoing' | 'Adjustment';
  quantity: number;
  reference: string;
  notes: string;
}

export interface AppNotification {
  id: string;
  role: UserRole;
  title: string;
  message: string;
  time: string;
  severity: 'info' | 'warning' | 'danger' | 'success';
  read: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'warning' | 'error' | 'info';
}
