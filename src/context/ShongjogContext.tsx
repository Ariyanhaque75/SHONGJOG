import React, { createContext, useContext, useState } from 'react';
import {
  AppNotification,
  Customer,
  Distributor,
  DistributorProduct,
  Order,
  OrderItem,
  OrderStatus,
  RetailerProduct,
  RetailerProfile,
  SaleTransaction,
  StockMovement,
  ToastMessage,
  UserRole,
} from '../types';
import {
  INITIAL_DISTRIBUTOR_PRODUCTS,
  INITIAL_RETAILER_PRODUCTS,
  INITIAL_STOCK_MOVEMENTS,
} from '../data/mockProducts';
import { INITIAL_SALES_TRANSACTIONS } from '../data/mockSales';
import { INITIAL_DISTRIBUTORS } from '../data/mockDistributors';
import { INITIAL_RETAILERS } from '../data/mockRetailers';
import { INITIAL_ORDERS } from '../data/mockOrders';
import { INITIAL_CUSTOMERS } from '../data/mockCustomers';

interface ShopSettings {
  shopName: string;
  ownerName: string;
  phone: string;
  address: string;
  lowStockAlertDefault: number;
  expiryWarningDays: number;
  autoDiscountAlert: boolean;
}

interface DistributorSettings {
  companyName: string;
  managerName: string;
  phone: string;
  warehouseAddress: string;
  defaultDeliveryWindow: string;
  lowStockAlertEnabled: boolean;
}

interface ShongjogContextValue {
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;

  retailerProducts: RetailerProduct[];
  addRetailerProduct: (product: Omit<RetailerProduct, 'id'>) => void;
  updateRetailerProduct: (product: RetailerProduct) => void;
  deleteRetailerProduct: (id: string) => void;
  applyExpiryDiscount: (id: string, discountPercent: number) => void;
  removeExpiredProduct: (id: string) => void;

  sales: SaleTransaction[];
  recordSale: (input: {
    productId: string;
    quantity: number;
    unitPrice: number;
    customerName?: string;
    paymentMethod: SaleTransaction['paymentMethod'];
  }) => boolean;

  distributors: Distributor[];
  distributorProducts: DistributorProduct[];
  addDistributorProduct: (product: Omit<DistributorProduct, 'id'>) => void;
  updateDistributorProduct: (product: DistributorProduct) => void;
  deleteDistributorProduct: (id: string) => void;

  stockMovements: StockMovement[];
  recordStockMovement: (input: {
    productId: string;
    type: StockMovement['type'];
    quantity: number;
    reference: string;
    notes: string;
  }) => void;

  orders: Order[];
  placeOrder: (input: {
    distributorId: string;
    items: OrderItem[];
    paymentTerm: Order['paymentTerm'];
    notes?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  customers: Customer[];
  addCustomer: (customer: Omit<Customer, 'id' | 'purchaseHistory' | 'totalPurchases' | 'lastVisit'>) => void;
  recordCustomerPayment: (customerId: string, amount: number) => void;

  retailers: RetailerProfile[];
  addRetailerConnection: (
    retailer: Omit<RetailerProfile, 'id' | 'connectedDate' | 'totalOrders' | 'totalPurchases'>
  ) => void;

  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: UserRole) => void;

  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  shopSettings: ShopSettings;
  updateShopSettings: (next: ShopSettings) => void;
  distributorSettings: DistributorSettings;
  updateDistributorSettings: (next: DistributorSettings) => void;
}

const ShongjogContext = createContext<ShongjogContextValue | null>(null);

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n-1',
    role: 'retailer',
    title: 'Expiry Alert: 4 items within 7 days',
    message: 'Aarong Plain Yogurt (2 days left) & Fresh Milk (3 days left) need priority sales.',
    time: '12 mins ago',
    severity: 'danger',
    read: false,
  },
  {
    id: 'n-2',
    role: 'retailer',
    title: 'Low Stock Alert: Mum Water 500ml',
    message: 'Only 18 bottles left against minimum level of 48. Reorder recommended.',
    time: '38 mins ago',
    severity: 'warning',
    read: false,
  },
  {
    id: 'n-3',
    role: 'retailer',
    title: 'Order ORD-2026-408 Delivered',
    message: 'Meghna Supply & Distribution completed your snack & beverage delivery.',
    time: 'Yesterday',
    severity: 'success',
    read: true,
  },
  {
    id: 'n-4',
    role: 'distributor',
    title: 'New Retailer Order: ORD-2026-412',
    message: 'Bismillah General Store requested 14 cases (৳5,610). Pending confirmation.',
    time: '18 mins ago',
    severity: 'info',
    read: false,
  },
  {
    id: 'n-5',
    role: 'distributor',
    title: 'Batch Expiry Warning: Dairy Cold Room',
    message: 'Aarong Yogurt Tray batch WD-2612-05 expires in 5 days.',
    time: '1 hr ago',
    severity: 'danger',
    read: false,
  },
  {
    id: 'n-6',
    role: 'distributor',
    title: 'Low Warehouse Stock: Vim Bar 300g',
    message: 'Available cartons (34) dropped below threshold (45).',
    time: '3 hrs ago',
    severity: 'warning',
    read: true,
  },
];

export const ShongjogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRole, setActiveRole] = useState<UserRole>('retailer');
  const [retailerProducts, setRetailerProducts] = useState<RetailerProduct[]>(
    INITIAL_RETAILER_PRODUCTS
  );
  const [sales, setSales] = useState<SaleTransaction[]>(INITIAL_SALES_TRANSACTIONS);
  const [distributors] = useState<Distributor[]>(INITIAL_DISTRIBUTORS);
  const [distributorProducts, setDistributorProducts] = useState<DistributorProduct[]>(
    INITIAL_DISTRIBUTOR_PRODUCTS
  );
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [retailers, setRetailers] = useState<RetailerProfile[]>(INITIAL_RETAILERS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [shopSettings, setShopSettings] = useState<ShopSettings>({
    shopName: 'Bismillah General Store',
    ownerName: 'Tariqul Islam',
    phone: '+880 1715-642890',
    address: 'Shop 14, Block C, Mirpur-10, Dhaka-1216',
    lowStockAlertDefault: 20,
    expiryWarningDays: 14,
    autoDiscountAlert: true,
  });

  const [distributorSettings, setDistributorSettings] = useState<DistributorSettings>({
    companyName: 'Meghna Supply & Distribution Ltd.',
    managerName: 'Kamrul Hasan',
    phone: '+880 1711-458920',
    warehouseAddress: 'Plot 42, Tejgaon Industrial Area, Dhaka-1208',
    defaultDeliveryWindow: 'Same Day (4-6 hrs)',
    lowStockAlertEnabled: true,
  });

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addRetailerProduct = (product: Omit<RetailerProduct, 'id'>) => {
    const newProduct: RetailerProduct = {
      ...product,
      id: `rp-${Date.now().toString().slice(-5)}`,
    };
    setRetailerProducts((prev) => [newProduct, ...prev]);
    addToast({
      type: 'success',
      title: 'Product added to inventory',
      description: `${newProduct.name} (${newProduct.currentStock} ${newProduct.unit}) saved.`,
    });
  };

  const updateRetailerProduct = (product: RetailerProduct) => {
    setRetailerProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    addToast({
      type: 'success',
      title: 'Product updated',
      description: `${product.name} inventory details saved.`,
    });
  };

  const deleteRetailerProduct = (id: string) => {
    const target = retailerProducts.find((p) => p.id === id);
    setRetailerProducts((prev) => prev.filter((p) => p.id !== id));
    addToast({
      type: 'info',
      title: 'Product removed',
      description: target ? `${target.name} deleted from catalog.` : 'Item removed.',
    });
  };

  const applyExpiryDiscount = (id: string, discountPercent: number) => {
    const target = retailerProducts.find((p) => p.id === id);
    if (!target) return;
    const discountedPrice = Math.max(
      1,
      Math.round(target.sellingPrice * (1 - discountPercent / 100))
    );
    setRetailerProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, discountPercent, sellingPrice: discountedPrice } : p
      )
    );
    addToast({
      type: 'success',
      title: `${discountPercent}% clearance discount applied`,
      description: `${target.name} updated to ৳${discountedPrice} to prevent expiry loss.`,
    });
  };

  const removeExpiredProduct = (id: string) => {
    const target = retailerProducts.find((p) => p.id === id);
    setRetailerProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, currentStock: 0, removedExpired: true } : p))
    );
    addToast({
      type: 'warning',
      title: 'Expired batch cleared from shelf',
      description: target
        ? `${target.name} logged as removed to maintain food safety.`
        : 'Expired stock cleared.',
    });
  };

  const recordSale: ShongjogContextValue['recordSale'] = ({
    productId,
    quantity,
    unitPrice,
    customerName,
    paymentMethod,
  }) => {
    const product = retailerProducts.find((p) => p.id === productId);
    if (!product) return false;
    if (quantity <= 0 || quantity > product.currentStock) {
      addToast({
        type: 'error',
        title: 'Insufficient stock',
        description: `Only ${product.currentStock} ${product.unit}(s) of ${product.name} available.`,
      });
      return false;
    }

    const totalAmount = quantity * unitPrice;
    const newTxn: SaleTransaction = {
      id: `TXN-${Math.floor(8842 + Math.random() * 900)}`,
      date: new Date().toISOString(),
      timeLabel: 'Just now',
      productId: product.id,
      productName: product.name,
      category: product.category,
      quantity,
      unitPrice,
      totalAmount,
      customerName: customerName?.trim() || 'Walk-in Customer',
      paymentMethod,
    };

    setSales((prev) => [newTxn, ...prev]);
    setRetailerProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              currentStock: Math.max(0, p.currentStock - quantity),
              weeklyUnitsSold: p.weeklyUnitsSold + quantity,
            }
          : p
      )
    );

    if (customerName && customerName.trim()) {
      const matched = customers.find(
        (c) => c.name.toLowerCase() === customerName.trim().toLowerCase()
      );
      if (matched) {
        const isCredit = paymentMethod === 'Credit (Baki)';
        setCustomers((prev) =>
          prev.map((c) =>
            c.id === matched.id
              ? {
                  ...c,
                  totalPurchases: c.totalPurchases + totalAmount,
                  outstandingBalance: isCredit
                    ? c.outstandingBalance + totalAmount
                    : c.outstandingBalance,
                  lastVisit: '2026-12-05',
                  purchaseHistory: [
                    {
                      id: `cph-${Date.now()}`,
                      date: '2026-12-05',
                      itemsSummary: `${product.name} (x${quantity})`,
                      amount: totalAmount,
                      paid: isCredit ? 0 : totalAmount,
                    },
                    ...c.purchaseHistory,
                  ],
                }
              : c
          )
        );
      }
    }

    addToast({
      type: 'success',
      title: 'Sale recorded',
      description: `${quantity} × ${product.name} — ৳${totalAmount.toLocaleString('en-IN')}`,
    });
    return true;
  };

  const addDistributorProduct = (product: Omit<DistributorProduct, 'id'>) => {
    const created: DistributorProduct = {
      ...product,
      id: `dp-${Date.now().toString().slice(-5)}`,
    };
    setDistributorProducts((prev) => [created, ...prev]);
    addToast({
      type: 'success',
      title: 'Wholesale product added',
      description: `${created.name} is now active in distributor catalog.`,
    });
  };

  const updateDistributorProduct = (product: DistributorProduct) => {
    setDistributorProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    addToast({
      type: 'success',
      title: 'Product catalog updated',
      description: `${product.name} saved.`,
    });
  };

  const deleteDistributorProduct = (id: string) => {
    const target = distributorProducts.find((p) => p.id === id);
    setDistributorProducts((prev) => prev.filter((p) => p.id !== id));
    addToast({
      type: 'info',
      title: 'Wholesale SKU deleted',
      description: target ? `${target.name} removed from catalog.` : 'SKU removed.',
    });
  };

  const recordStockMovement: ShongjogContextValue['recordStockMovement'] = ({
    productId,
    type,
    quantity,
    reference,
    notes,
  }) => {
    const product = distributorProducts.find((p) => p.id === productId);
    if (!product) return;

    const delta = type === 'Incoming' ? Math.abs(quantity) : type === 'Outgoing' ? -Math.abs(quantity) : quantity;
    setDistributorProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, availableQuantity: Math.max(0, p.availableQuantity + delta) }
          : p
      )
    );

    const newMove: StockMovement = {
      id: `sm-${Date.now().toString().slice(-5)}`,
      date: '2026-12-05 10:05',
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      type,
      quantity: delta,
      reference,
      notes,
    };
    setStockMovements((prev) => [newMove, ...prev]);

    addToast({
      type: 'success',
      title: `${type} stock recorded`,
      description: `${product.name}: ${delta >= 0 ? `+${delta}` : delta} ${product.unit}`,
    });
  };

  const placeOrder: ShongjogContextValue['placeOrder'] = ({
    distributorId,
    items,
    paymentTerm,
    notes,
  }) => {
    const dist = distributors.find((d) => d.id === distributorId) ?? distributors[0];
    const totalValue = items.reduce((sum, item) => sum + item.totalPrice, 0);
    const newOrder: Order = {
      id: `ORD-2026-${Math.floor(413 + Math.random() * 500)}`,
      retailerId: 'ret-01',
      retailerName: shopSettings.ownerName,
      retailerShop: shopSettings.shopName,
      retailerPhone: shopSettings.phone,
      retailerAddress: shopSettings.address,
      distributorId: dist.id,
      distributorName: dist.businessName,
      items,
      totalValue,
      orderDate: '2026-12-05',
      expectedDelivery: '2026-12-06',
      status: 'Pending',
      paymentTerm,
      notes,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        role: 'distributor',
        title: `New Order ${newOrder.id}`,
        message: `${newOrder.retailerShop} placed an order worth ৳${totalValue.toLocaleString('en-IN')}.`,
        time: 'Just now',
        severity: 'info',
        read: false,
      },
      ...prev,
    ]);
    addToast({
      type: 'success',
      title: `Order ${newOrder.id} submitted`,
      description: `Sent to ${dist.businessName} for confirmation.`,
    });
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const target = orders.find((o) => o.id === orderId);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    if (target) {
      addToast({
        type: status === 'Cancelled' ? 'warning' : 'success',
        title: `Order ${orderId} → ${status}`,
        description: `${target.retailerShop} order status updated.`,
      });
    }
  };

  const addCustomer: ShongjogContextValue['addCustomer'] = (customer) => {
    const created: Customer = {
      ...customer,
      id: `cust-${Date.now().toString().slice(-5)}`,
      totalPurchases: customer.outstandingBalance,
      lastVisit: '2026-12-05',
      purchaseHistory:
        customer.outstandingBalance > 0
          ? [
              {
                id: `cph-${Date.now()}`,
                date: '2026-12-05',
                itemsSummary: 'Opening Balance',
                amount: customer.outstandingBalance,
                paid: 0,
              },
            ]
          : [],
    };
    setCustomers((prev) => [created, ...prev]);
    addToast({
      type: 'success',
      title: 'Customer added to notebook',
      description: `${created.name} (${created.phone}) saved.`,
    });
  };

  const recordCustomerPayment = (customerId: string, amount: number) => {
    const cust = customers.find((c) => c.id === customerId);
    if (!cust || amount <= 0) return;
    const paidAmount = Math.min(cust.outstandingBalance, amount);
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? {
              ...c,
              outstandingBalance: Math.max(0, c.outstandingBalance - paidAmount),
              lastVisit: '2026-12-05',
              purchaseHistory: [
                {
                  id: `cph-${Date.now()}`,
                  date: '2026-12-05',
                  itemsSummary: 'Due Payment Received',
                  amount: 0,
                  paid: paidAmount,
                },
                ...c.purchaseHistory,
              ],
            }
          : c
      )
    );
    addToast({
      type: 'success',
      title: 'Payment recorded',
      description: `৳${paidAmount.toLocaleString('en-IN')} received from ${cust.name}.`,
    });
  };

  const addRetailerConnection: ShongjogContextValue['addRetailerConnection'] = (retailer) => {
    const created: RetailerProfile = {
      ...retailer,
      id: `ret-${Date.now().toString().slice(-5)}`,
      connectedDate: '2026-12-05',
      totalOrders: 0,
      totalPurchases: 0,
    };
    setRetailers((prev) => [created, ...prev]);
    addToast({
      type: 'success',
      title: 'Retailer connected',
      description: `${created.shopName} added to your distribution network.`,
    });
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = (role: UserRole) => {
    setNotifications((prev) => prev.map((n) => (n.role === role ? { ...n, read: true } : n)));
  };

  return (
    <ShongjogContext.Provider
      value={{
        activeRole,
        setActiveRole,
        retailerProducts,
        addRetailerProduct,
        updateRetailerProduct,
        deleteRetailerProduct,
        applyExpiryDiscount,
        removeExpiredProduct,
        sales,
        recordSale,
        distributors,
        distributorProducts,
        addDistributorProduct,
        updateDistributorProduct,
        deleteDistributorProduct,
        stockMovements,
        recordStockMovement,
        orders,
        placeOrder,
        updateOrderStatus,
        customers,
        addCustomer,
        recordCustomerPayment,
        retailers,
        addRetailerConnection,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        toasts,
        addToast,
        dismissToast,
        shopSettings,
        updateShopSettings: setShopSettings,
        distributorSettings,
        updateDistributorSettings: setDistributorSettings,
      }}
    >
      {children}
    </ShongjogContext.Provider>
  );
};

export function useShongjog(): ShongjogContextValue {
  const ctx = useContext(ShongjogContext);
  if (!ctx) {
    throw new Error('useShongjog must be used inside ShongjogProvider');
  }
  return ctx;
}
