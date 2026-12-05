import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Banknote,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Package,
  Store,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '../../components/common/Badge';
import { ProductThumb } from '../../components/common/ProductThumb';
import { StatCard } from '../../components/common/StatCard';
import { useShongjog } from '../../context/ShongjogContext';
import { DISTRIBUTOR_MONTHLY_REVENUE } from '../../data/mockSales';
import { formatBDT } from '../../utils/formatters';

export const DistributorOverview: React.FC = () => {
  const navigate = useNavigate();
  const {
    distributorProducts,
    retailers,
    orders,
    distributorSettings,
  } = useShongjog();

  const metrics = useMemo(() => {
    const totalProducts = distributorProducts.length;
    const connectedRetailers = retailers.length;
    const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
    const completedOrders = orders.filter((o) => o.status === 'Delivered').length;
    const totalSales =
      2140000 +
      orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.totalValue, 0);
    const availableStock = distributorProducts.reduce((sum, p) => sum + p.availableQuantity, 0);
    const lowStock = distributorProducts.filter(
      (p) => p.availableQuantity <= p.minStockThreshold
    );

    return {
      totalProducts,
      connectedRetailers,
      pendingOrders,
      completedOrders,
      totalSales,
      availableStock,
      lowStock,
    };
  }, [distributorProducts, retailers, orders]);

  const topProducts = useMemo(() => {
    return [...distributorProducts]
      .sort((a, b) => b.monthlyUnitsSold * b.wholesalePrice - a.monthlyUnitsSold * a.wholesalePrice)
      .slice(0, 5);
  }, [distributorProducts]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            Distributor Overview — {distributorSettings.companyName}
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Monitor wholesale inventory, incoming retailer orders, and territory revenue.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/distributor/orders')}
          className="px-4 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          Manage Orders ({metrics.pendingOrders} Pending)
        </button>
      </div>

      {/* Top 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Products"
          value={metrics.totalProducts}
          sublabel="Wholesale SKUs"
          icon={Package}
          tone="deep"
          onClick={() => navigate('/distributor/products')}
        />
        <StatCard
          label="Connected Retailers"
          value={metrics.connectedRetailers}
          trend={{ text: 'Active network', positive: true }}
          icon={Store}
          tone="emerald"
          onClick={() => navigate('/distributor/retailers')}
        />
        <StatCard
          label="Pending Orders"
          value={metrics.pendingOrders}
          sublabel="Awaiting confirmation"
          icon={ClipboardList}
          tone="amber"
          onClick={() => navigate('/distributor/orders')}
        />
        <StatCard
          label="Completed Orders"
          value={metrics.completedOrders + 212}
          sublabel="Delivered this cycle"
          icon={CheckCircle2}
          tone="emerald"
          onClick={() => navigate('/distributor/orders')}
        />
        <StatCard
          label="Total Sales"
          value={formatBDT(metrics.totalSales)}
          trend={{ text: '+8.9% vs last month', positive: true }}
          icon={Banknote}
          tone="emerald"
          onClick={() => navigate('/distributor/revenue')}
        />
        <StatCard
          label="Available Stock"
          value={metrics.availableStock.toLocaleString()}
          sublabel="Cases & cartons"
          icon={Boxes}
          tone="neutral"
          onClick={() => navigate('/distributor/inventory')}
        />
      </div>

      {/* Revenue Chart + Top Selling Wholesale Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Monthly Wholesale Revenue</h2>
              <p className="text-xs text-[#738078]">6-month distribution turnover (BDT)</p>
            </div>
            <Badge tone="emerald">218 Orders in Dec</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={DISTRIBUTOR_MONTHLY_REVENUE}
                margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="distRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#104B36" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#104B36" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `৳${(v / 100000).toFixed(0)}L`}
                />
                <Tooltip
                  formatter={(v: number) => [formatBDT(v), 'Revenue']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#104B36"
                  strokeWidth={2.5}
                  fill="url(#distRevGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Top-Selling Wholesale SKUs</h2>
              <p className="text-xs text-[#738078]">Monthly case volume leaders</p>
            </div>
          </div>
          <div className="space-y-3">
            {topProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ProductThumb category={p.category} name={p.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#17231D] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      {p.monthlyUnitsSold} {p.unit}s/mo · Stock: {p.availableQuantity}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#104B36] shrink-0 tabular-nums">
                  {formatBDT(p.monthlyUnitsSold * p.wholesalePrice)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders + Retailer Activity + Low Stock Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#17231D]">Recent Retailer Orders</h2>
            <button
              type="button"
              onClick={() => navigate('/distributor/orders')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              Manage all
            </button>
          </div>
          <div className="space-y-2.5">
            {orders.slice(0, 5).map((ord) => (
              <div
                key={ord.id}
                className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#17231D] truncate">
                    {ord.id} · {ord.retailerShop}
                  </p>
                  <p className="text-[11px] text-[#738078]">
                    {ord.items.length} SKU(s) · {formatBDT(ord.totalValue)}
                  </p>
                </div>
                <Badge
                  tone={
                    ord.status === 'Delivered'
                      ? 'success'
                      : ord.status === 'Pending'
                      ? 'warning'
                      : ord.status === 'Cancelled'
                      ? 'danger'
                      : 'info'
                  }
                >
                  {ord.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#17231D]">Retailer Activity</h2>
            <button
              type="button"
              onClick={() => navigate('/distributor/retailers')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              Network
            </button>
          </div>
          <div className="space-y-2.5">
            {retailers.slice(0, 4).map((ret) => (
              <div
                key={ret.id}
                className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#17231D] truncate">{ret.shopName}</p>
                  <p className="text-[11px] text-[#738078]">
                    {ret.area} · {ret.totalOrders} orders
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#16A36A] tabular-nums">
                  {formatBDT(ret.totalPurchases)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#17231D]">Low-Stock Alerts</h2>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="space-y-2.5">
            {metrics.lowStock.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80"
              >
                <p className="text-xs font-bold text-[#17231D] truncate">{item.name}</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  {item.availableQuantity} {item.unit}s left (Min {item.minStockThreshold})
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
