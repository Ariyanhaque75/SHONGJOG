import React, { useMemo, useState } from 'react';
import {
  Banknote,
  PlusCircle,
  Receipt,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { SaleTransaction } from '../../types';
import { formatBDT } from '../../utils/formatters';
import { HOURLY_TODAY_SALES } from '../../data/mockSales';

export const RetailerDailySales: React.FC = () => {
  const { retailerProducts, sales, recordSale, customers } = useShongjog();

  const availableProducts = useMemo(
    () => retailerProducts.filter((p) => p.currentStock > 0),
    [retailerProducts]
  );

  const [selectedProductId, setSelectedProductId] = useState(availableProducts[0]?.id || '');
  const selectedProduct = retailerProducts.find((p) => p.id === selectedProductId) || availableProducts[0];

  const [quantity, setQuantity] = useState(2);
  const [unitPrice, setUnitPrice] = useState<number>(selectedProduct?.sellingPrice || 25);
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<SaleTransaction['paymentMethod']>('Cash');

  const handleProductChange = (id: string) => {
    setSelectedProductId(id);
    const prod = retailerProducts.find((p) => p.id === id);
    if (prod) setUnitPrice(prod.sellingPrice);
  };

  const handleRecordSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    const ok = recordSale({
      productId: selectedProduct.id,
      quantity,
      unitPrice,
      customerName,
      paymentMethod,
    });
    if (ok) {
      setQuantity(1);
      setCustomerName('');
    }
  };

  const metrics = useMemo(() => {
    const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmount, 0);
    const totalTransactions = sales.length;
    const unitsSold = sales.reduce((sum, s) => sum + s.quantity, 0);
    const avgTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;
    return { totalRevenue, totalTransactions, unitsSold, avgTransaction };
  }, [sales]);

  const topProducts = useMemo(() => {
    const map = new Map<string, { name: string; category: SaleTransaction['category']; units: number; revenue: number }>();
    sales.forEach((s) => {
      const existing = map.get(s.productId);
      if (existing) {
        existing.units += s.quantity;
        existing.revenue += s.totalAmount;
      } else {
        map.set(s.productId, {
          name: s.productName,
          category: s.category,
          units: s.quantity,
          revenue: s.totalAmount,
        });
      }
    });
    return Array.from(map.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [sales]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Daily Sales &amp; POS Entry</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Record counter sales in seconds — stock levels and daily revenue update automatically.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Today's Revenue"
          value={formatBDT(metrics.totalRevenue)}
          trend={{ text: 'Live session total', positive: true }}
          icon={Banknote}
          tone="emerald"
        />
        <StatCard
          label="Total Transactions"
          value={metrics.totalTransactions}
          sublabel="Counter invoices"
          icon={Receipt}
          tone="deep"
        />
        <StatCard
          label="Units Sold"
          value={metrics.unitsSold}
          sublabel="Across all categories"
          icon={ShoppingBag}
          tone="emerald"
        />
        <StatCard
          label="Avg Transaction Value"
          value={formatBDT(metrics.avgTransaction)}
          sublabel="Per customer bill"
          icon={TrendingUp}
          tone="neutral"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Quick Sales Entry Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Quick Sales Entry</h2>
              <p className="text-[11px] text-[#738078]">Select product, quantity &amp; payment method</p>
            </div>
          </div>

          <form onSubmit={handleRecordSale} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">
                Select Product
              </label>
              <select
                value={selectedProduct?.id || ''}
                onChange={(e) => handleProductChange(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
              >
                {availableProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatBDT(p.sellingPrice)} ({p.currentStock} {p.unit} left)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1">
                  Quantity ({selectedProduct?.unit || 'Unit'})
                </label>
                <input
                  type="number"
                  min={1}
                  max={selectedProduct?.currentStock || 999}
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1">
                  Selling Price (BDT)
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1">
                  Customer (Optional)
                </label>
                <input
                  type="text"
                  list="customer-notebook-list"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Walk-in Customer"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
                />
                <datalist id="customer-notebook-list">
                  {customers.map((c) => (
                    <option key={c.id} value={c.name} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17231D] mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as SaleTransaction['paymentMethod'])
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
                >
                  <option value="Cash">Cash</option>
                  <option value="bKash">bKash</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Credit (Baki)">Credit (Baki)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#EBF8F2] border border-[#BCE6D3] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#104B36]">Bill Total</span>
              <span className="text-lg font-bold text-[#104B36] tabular-nums">
                {formatBDT(quantity * unitPrice)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold transition-colors"
            >
              Record Sale
            </button>
          </form>
        </div>

        {/* Hourly Sales Chart + Top Sellers Today */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-bold text-[#17231D]">Today&apos;s Sales Performance</h2>
                <p className="text-xs text-[#738078]">Hourly counter revenue progression</p>
              </div>
              <Badge tone="emerald">Live Counter</Badge>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={HOURLY_TODAY_SALES} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#738078' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `৳${v}`}
                  />
                  <Tooltip
                    formatter={(v: number) => [formatBDT(v), 'Revenue']}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                  />
                  <Bar dataKey="revenue" fill="#16A36A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
            <h2 className="text-sm font-bold text-[#17231D] mb-3">Today&apos;s Top-Selling Items</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topProducts.slice(0, 4).map((item) => (
                <div
                  key={item.name}
                  className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ProductThumb category={item.category} name={item.name} size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#17231D] truncate">{item.name}</p>
                      <p className="text-[11px] text-[#738078]">{item.units} units sold</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#16A36A] shrink-0">
                    {formatBDT(item.revenue)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#17231D]">Recent Sales Transactions</h2>
            <p className="text-xs text-[#738078]">Showing {sales.length} recorded sales</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3 px-4">Invoice ID</th>
                <th className="py-3 px-3">Product</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3 text-right">Qty</th>
                <th className="py-3 px-3 text-right">Unit Price</th>
                <th className="py-3 px-3">Payment</th>
                <th className="py-3 px-3">Time</th>
                <th className="py-3 px-4 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sales.map((txn) => (
                <tr key={txn.id} className="hover:bg-[#F7F9F7]/70">
                  <td className="py-3 px-4 font-mono text-xs text-[#738078]">{txn.id}</td>
                  <td className="py-3 px-3 font-medium text-[#17231D]">{txn.productName}</td>
                  <td className="py-3 px-3 text-xs text-[#738078]">{txn.customerName}</td>
                  <td className="py-3 px-3 text-right tabular-nums">{txn.quantity}</td>
                  <td className="py-3 px-3 text-right tabular-nums text-xs text-[#738078]">
                    {formatBDT(txn.unitPrice)}
                  </td>
                  <td className="py-3 px-3">
                    <Badge tone={txn.paymentMethod === 'Credit (Baki)' ? 'warning' : 'emerald'}>
                      {txn.paymentMethod}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#738078]">{txn.timeLabel}</td>
                  <td className="py-3 px-4 text-right font-bold text-[#17231D] tabular-nums">
                    {formatBDT(txn.totalAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
