import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  Boxes,
  CalendarClock,
  Package,
  ShoppingCart,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import {
  HOURLY_TODAY_SALES,
  MONTHLY_SALES_SERIES,
  WEEKLY_SALES_SERIES,
} from '../../data/mockSales';
import {
  formatBDT,
  getDaysRemaining,
  getExpiryBucket,
  getStockStatus,
} from '../../utils/formatters';

type DateRange = 'today' | '7d' | '30d';

export const RetailerOverview: React.FC = () => {
  const navigate = useNavigate();
  const { retailerProducts, sales, shopSettings } = useShongjog();
  const [dateRange, setDateRange] = useState<DateRange>('7d');

  const stats = useMemo(() => {
    const totalProducts = retailerProducts.length;
    const totalUnits = retailerProducts.reduce((sum, p) => sum + p.currentStock, 0);
    const inventoryValue = retailerProducts.reduce(
      (sum, p) => sum + p.currentStock * p.purchasePrice,
      0
    );
    const todaysSales = sales.reduce((sum, s) => sum + s.totalAmount, 0);
    const lowStockItems = retailerProducts.filter(
      (p) => getStockStatus(p.currentStock, p.minStockLevel) !== 'In Stock'
    );
    const expiringItems = retailerProducts.filter((p) => {
      if (p.currentStock <= 0) return false;
      const days = getDaysRemaining(p.expiryDate);
      const bucket = getExpiryBucket(days);
      return bucket === 'Expired' || bucket === 'Within 7 Days' || bucket === 'Within 30 Days';
    });

    const inStockCount = retailerProducts.filter(
      (p) => getStockStatus(p.currentStock, p.minStockLevel) === 'In Stock'
    ).length;
    const lowOnlyCount = retailerProducts.filter(
      (p) => getStockStatus(p.currentStock, p.minStockLevel) === 'Low Stock'
    ).length;
    const outOnlyCount = retailerProducts.filter(
      (p) => getStockStatus(p.currentStock, p.minStockLevel) === 'Out of Stock'
    ).length;

    return {
      totalProducts,
      totalUnits,
      inventoryValue,
      todaysSales,
      lowStockItems,
      expiringItems,
      healthData: [
        { name: 'In Stock', value: inStockCount, color: '#16A36A' },
        { name: 'Low Stock', value: lowOnlyCount, color: '#F59E0B' },
        { name: 'Out of Stock', value: outOnlyCount, color: '#EF4444' },
      ],
    };
  }, [retailerProducts, sales]);

  const topSelling = useMemo(() => {
    return [...retailerProducts]
      .sort((a, b) => b.weeklyUnitsSold * b.sellingPrice - a.weeklyUnitsSold * a.sellingPrice)
      .slice(0, 5);
  }, [retailerProducts]);

  const salesChartData = useMemo(() => {
    if (dateRange === 'today') {
      return HOURLY_TODAY_SALES.map((d) => ({ label: d.hour, sales: d.revenue }));
    }
    if (dateRange === '30d') {
      return MONTHLY_SALES_SERIES.map((d) => ({ label: d.label, sales: d.revenue }));
    }
    return WEEKLY_SALES_SERIES.map((d) => ({ label: d.day, sales: d.sales }));
  }, [dateRange]);

  const rangeRevenueLabel =
    dateRange === 'today'
      ? formatBDT(stats.todaysSales)
      : dateRange === '7d'
      ? formatBDT(91264 + (stats.todaysSales - 12464))
      : formatBDT(343464 + (stats.todaysSales - 12464));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header + Date Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            Retailer Overview — {shopSettings.shopName}
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Real-time shop inventory, daily sales, and expiry prevention at a glance.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1">
            {(
              [
                { id: 'today', label: 'Today' },
                { id: '7d', label: '7 Days' },
                { id: '30d', label: '30 Days' },
              ] as { id: DateRange; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDateRange(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  dateRange === tab.id
                    ? 'bg-[#16A36A] text-white'
                    : 'text-[#738078] hover:text-[#17231D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/retailer/sales')}
            className="px-3.5 py-2 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>New Sale</span>
          </button>
        </div>
      </div>

      {/* Top 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          label="Today's Sales"
          value={formatBDT(stats.todaysSales)}
          trend={{ text: '+14.2% vs yesterday', positive: true }}
          sublabel={`${sales.length} txns`}
          icon={Banknote}
          tone="emerald"
          onClick={() => navigate('/retailer/sales')}
        />
        <StatCard
          label="Total Products"
          value={stats.totalProducts}
          trend={{ text: `${stats.totalUnits} total units`, positive: true }}
          sublabel="7 categories"
          icon={Package}
          tone="deep"
          onClick={() => navigate('/retailer/inventory')}
        />
        <StatCard
          label="Inventory Value"
          value={formatBDT(stats.inventoryValue)}
          trend={{ text: 'Cost valuation', positive: true }}
          sublabel="Active shelf stock"
          icon={Boxes}
          tone="emerald"
          onClick={() => navigate('/retailer/inventory')}
        />
        <StatCard
          label="Low Stock Products"
          value={stats.lowStockItems.length}
          trend={{ text: 'Reorder needed', positive: false }}
          sublabel="Below min level"
          icon={AlertTriangle}
          tone="amber"
          onClick={() => navigate('/retailer/orders')}
        />
        <StatCard
          label="Near Expiry / Expired"
          value={stats.expiringItems.length}
          trend={{ text: 'Prevent waste', positive: false }}
          sublabel="Within 30 days"
          icon={CalendarClock}
          tone="danger"
          onClick={() => navigate('/retailer/expiry')}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sales Overview Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">
                Sales Overview ({dateRange === 'today' ? 'Today' : dateRange === '7d' ? 'Last 7 Days' : 'Last 30 Days'})
              </h2>
              <p className="text-xs text-[#738078]">
                Period Revenue: <span className="font-semibold text-[#17231D]">{rangeRevenueLabel}</span>
              </p>
            </div>
            <Badge tone="emerald">
              <TrendingUp className="w-3 h-3" />
              Healthy Demand
            </Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesChartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="retailSalesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16A36A" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#16A36A" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `৳${v >= 1000 ? `${Math.round(v / 1000)}k` : v}`}
                />
                <Tooltip
                  formatter={(value: number) => [formatBDT(value), 'Sales']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#16A36A"
                  strokeWidth={2.5}
                  fill="url(#retailSalesGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Sales Performance Bar Chart */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Weekly Sales Performance</h2>
              <p className="text-xs text-[#738078]">Actual sales vs daily target (BDT)</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_SALES_SERIES} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value: number, name: string) => [
                    formatBDT(value),
                    name === 'sales' ? 'Actual Sales' : 'Target',
                  ]}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Bar dataKey="sales" fill="#16A36A" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" fill="#D1F2E4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Inventory Health + Simulated AI Insights + Top Selling */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Inventory Health */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#17231D]">Inventory Health</h2>
            <p className="text-xs text-[#738078]">Stock availability across {stats.totalProducts} SKUs</p>
          </div>
          <div className="h-44 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.healthData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={44}
                  outerRadius={66}
                  paddingAngle={3}
                >
                  {stats.healthData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {stats.healthData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[#17231D] font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-[#17231D]">{item.value} SKUs</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI-Powered Business Insights (Simulated) */}
        <div className="lg:col-span-4 bg-[#104B36] text-white rounded-2xl p-5 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200">
                <Sparkles className="w-4 h-4" />
                <span>SHONGJOG Intelligence</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-emerald-100">
                Simulated AI
              </span>
            </div>
            <h2 className="mt-2 text-base font-bold">Smart Shop Recommendations</h2>
            <div className="mt-4 space-y-2.5">
              {[
                'Your beverage category grew +16% this week. Bottled water & Coca-Cola 250ml are leading.',
                'Fresh Milk 1L & Aarong Yogurt expire within 3 days — prioritize front-shelf placement.',
                'Mum Water 500ml & Vim Bar 300g are below minimum stock. Restock before weekend demand.',
              ].map((tip, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-white/10 border border-white/10 text-xs text-emerald-50 leading-relaxed"
                >
                  {tip}
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/retailer/insights')}
            className="mt-4 w-full py-2.5 rounded-xl bg-[#16A36A] hover:bg-emerald-500 text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <span>Open Demand Insights</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Top Selling Products */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Top-Selling Products</h2>
              <p className="text-xs text-[#738078]">7-day revenue leaders</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/retailer/inventory')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              View all
            </button>
          </div>
          <div className="space-y-3">
            {topSelling.map((product) => (
              <div key={product.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ProductThumb category={product.category} name={product.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#17231D] truncate">{product.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      {product.weeklyUnitsSold} {product.unit}s sold
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#17231D] shrink-0 tabular-nums">
                  {formatBDT(product.weeklyUnitsSold * product.sellingPrice)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Alerts, Expiring Products, Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Low Stock Alerts */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Low-Stock Alerts</h2>
              <p className="text-xs text-[#738078]">Items at or below reorder threshold</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/retailer/orders')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              Reorder
            </button>
          </div>
          <div className="space-y-2.5">
            {stats.lowStockItems.slice(0, 5).map((item) => {
              const status = getStockStatus(item.currentStock, item.minStockLevel);
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#17231D] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Stock: {item.currentStock} / Min: {item.minStockLevel} {item.unit}s
                    </p>
                  </div>
                  <Badge tone={status === 'Out of Stock' ? 'danger' : 'warning'}>{status}</Badge>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expiring Products */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Expiring Products</h2>
              <p className="text-xs text-[#738078]">Priority items to prevent loss</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/retailer/expiry')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              Expiry Monitor
            </button>
          </div>
          <div className="space-y-2.5">
            {stats.expiringItems.slice(0, 5).map((item) => {
              const days = getDaysRemaining(item.expiryDate);
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#17231D] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Batch {item.batchNumber} · {item.currentStock} {item.unit}s
                    </p>
                  </div>
                  <Badge tone={days < 0 || days <= 3 ? 'danger' : 'warning'}>
                    {days < 0 ? `Expired (${Math.abs(days)}d)` : `${days}d left`}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Recent Transactions</h2>
              <p className="text-xs text-[#738078]">Latest counter sales</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/retailer/sales')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              All Sales
            </button>
          </div>
          <div className="space-y-2.5">
            {sales.slice(0, 5).map((txn) => (
              <div
                key={txn.id}
                className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#17231D] truncate">
                    {txn.productName}
                  </p>
                  <p className="text-[11px] text-[#738078]">
                    {txn.quantity} units · {txn.paymentMethod} · {txn.timeLabel}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#16A36A] shrink-0 tabular-nums">
                  {formatBDT(txn.totalAmount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
