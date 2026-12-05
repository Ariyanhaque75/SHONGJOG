import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Boxes,
  CalendarClock,
  ClipboardList,
  FileSpreadsheet,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { ShongjogProvider, useShongjog } from './context/ShongjogContext';
import { ToastContainer } from './components/common/ToastContainer';
import { NavItem, PortalLayout } from './components/layout/PortalLayout';
import { LandingPage } from './pages/landing/LandingPage';

import { RetailerOverview } from './pages/retailer/RetailerOverview';
import { RetailerInventory } from './pages/retailer/RetailerInventory';
import { RetailerDailySales } from './pages/retailer/RetailerDailySales';
import { RetailerExpiryMonitor } from './pages/retailer/RetailerExpiryMonitor';
import { RetailerDemandInsights } from './pages/retailer/RetailerDemandInsights';
import { RetailerPlaceOrders } from './pages/retailer/RetailerPlaceOrders';
import { RetailerDistributors } from './pages/retailer/RetailerDistributors';
import { RetailerCustomers } from './pages/retailer/RetailerCustomers';
import { RetailerReports } from './pages/retailer/RetailerReports';
import { RetailerSettings } from './pages/retailer/RetailerSettings';

import { DistributorOverview } from './pages/distributor/DistributorOverview';
import { DistributorProducts } from './pages/distributor/DistributorProducts';
import { DistributorInventory } from './pages/distributor/DistributorInventory';
import { DistributorRetailers } from './pages/distributor/DistributorRetailers';
import { DistributorOrders } from './pages/distributor/DistributorOrders';
import { DistributorSalesRevenue } from './pages/distributor/DistributorSalesRevenue';
import { DistributorStockAlerts } from './pages/distributor/DistributorStockAlerts';
import { DistributorReports } from './pages/distributor/DistributorReports';
import { DistributorSettings } from './pages/distributor/DistributorSettings';
import { getDaysRemaining } from './utils/formatters';

const RetailerShell: React.FC = () => {
  const { retailerProducts } = useShongjog();
  const urgentExpiryCount = retailerProducts.filter(
    (p) => p.currentStock > 0 && getDaysRemaining(p.expiryDate) <= 7
  ).length;

  const navItems: NavItem[] = [
    { label: 'Overview', to: '/retailer', icon: LayoutDashboard, end: true },
    { label: 'My Inventory', to: '/retailer/inventory', icon: Package },
    { label: 'Daily Sales', to: '/retailer/sales', icon: TrendingUp },
    {
      label: 'Expiry Monitor',
      to: '/retailer/expiry',
      icon: CalendarClock,
      badge: urgentExpiryCount,
    },
    { label: 'Demand Insights', to: '/retailer/insights', icon: Sparkles },
    { label: 'Place Orders', to: '/retailer/orders', icon: ShoppingCart },
    { label: 'My Distributors', to: '/retailer/distributors', icon: Truck },
    { label: 'Customer Notebook', to: '/retailer/customers', icon: BookOpen },
    { label: 'Reports', to: '/retailer/reports', icon: FileSpreadsheet },
    { label: 'Settings', to: '/retailer/settings', icon: Settings },
  ];

  return <PortalLayout role="retailer" navItems={navItems} />;
};

const DistributorShell: React.FC = () => {
  const { orders, distributorProducts } = useShongjog();
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;
  const stockAlertCount = distributorProducts.filter(
    (p) => p.availableQuantity <= p.minStockThreshold
  ).length;

  const navItems: NavItem[] = [
    { label: 'Overview', to: '/distributor', icon: LayoutDashboard, end: true },
    { label: 'My Products', to: '/distributor/products', icon: Package },
    { label: 'Inventory Management', to: '/distributor/inventory', icon: Boxes },
    { label: 'Retailer Network', to: '/distributor/retailers', icon: Store },
    {
      label: 'Orders',
      to: '/distributor/orders',
      icon: ClipboardList,
      badge: pendingOrdersCount,
    },
    { label: 'Sales & Revenue', to: '/distributor/revenue', icon: BarChart3 },
    {
      label: 'Stock Alerts',
      to: '/distributor/alerts',
      icon: AlertTriangle,
      badge: stockAlertCount,
    },
    { label: 'Reports', to: '/distributor/reports', icon: FileSpreadsheet },
    { label: 'Settings', to: '/distributor/settings', icon: Settings },
  ];

  return <PortalLayout role="distributor" navItems={navItems} />;
};

export const App: React.FC = () => {
  return (
    <ShongjogProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="/retailer" element={<RetailerShell />}>
            <Route index element={<RetailerOverview />} />
            <Route path="inventory" element={<RetailerInventory />} />
            <Route path="sales" element={<RetailerDailySales />} />
            <Route path="expiry" element={<RetailerExpiryMonitor />} />
            <Route path="insights" element={<RetailerDemandInsights />} />
            <Route path="orders" element={<RetailerPlaceOrders />} />
            <Route path="distributors" element={<RetailerDistributors />} />
            <Route path="customers" element={<RetailerCustomers />} />
            <Route path="reports" element={<RetailerReports />} />
            <Route path="settings" element={<RetailerSettings />} />
          </Route>

          <Route path="/distributor" element={<DistributorShell />}>
            <Route index element={<DistributorOverview />} />
            <Route path="products" element={<DistributorProducts />} />
            <Route path="inventory" element={<DistributorInventory />} />
            <Route path="retailers" element={<DistributorRetailers />} />
            <Route path="orders" element={<DistributorOrders />} />
            <Route path="revenue" element={<DistributorSalesRevenue />} />
            <Route path="alerts" element={<DistributorStockAlerts />} />
            <Route path="reports" element={<DistributorReports />} />
            <Route path="settings" element={<DistributorSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </ShongjogProvider>
  );
};

export default App;
