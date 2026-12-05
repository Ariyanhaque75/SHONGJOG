import React, { useMemo } from 'react';
import { Download, FileSpreadsheet, Leaf, TrendingUp } from 'lucide-react';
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
import { useShongjog } from '../../context/ShongjogContext';
import { MONTHLY_SALES_SERIES } from '../../data/mockSales';
import { PRODUCT_CATEGORIES, formatBDT } from '../../utils/formatters';

export const RetailerReports: React.FC = () => {
  const { retailerProducts, sales, addToast, shopSettings } = useShongjog();

  const categoryBreakdown = useMemo(() => {
    return PRODUCT_CATEGORIES.map((cat) => {
      const items = retailerProducts.filter((p) => p.category === cat);
      const stockValue = items.reduce((s, p) => s + p.currentStock * p.purchasePrice, 0);
      const retailPotential = items.reduce((s, p) => s + p.currentStock * p.sellingPrice, 0);
      return {
        category: cat,
        shortName: cat.split(' ')[0],
        skus: items.length,
        stockValue,
        retailPotential,
      };
    });
  }, [retailerProducts]);

  const totalMarginPotential = categoryBreakdown.reduce(
    (sum, c) => sum + (c.retailPotential - c.stockValue),
    0
  );

  const exportCsv = () => {
    const header = 'SKU,Name,Category,Stock,PurchasePrice,SellingPrice,ExpiryDate\n';
    const rows = retailerProducts
      .map(
        (p) =>
          `"${p.sku}","${p.name}","${p.category}",${p.currentStock},${p.purchasePrice},${p.sellingPrice},${p.expiryDate}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'shongjog-retailer-inventory-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    addToast({
      type: 'success',
      title: 'CSV report exported',
      description: 'Downloaded shongjog-retailer-inventory-report.csv',
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            Business &amp; SDG 12.3 Reports
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Financial valuation, gross margin outlook, and expiry loss prevented for{' '}
            {shopSettings.shopName}.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="px-4 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold inline-flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          <span>Export Inventory CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="30-Day Gross Revenue"
          value={formatBDT(343464)}
          trend={{ text: '+11.8% month-over-month', positive: true }}
          icon={TrendingUp}
          tone="emerald"
        />
        <StatCard
          label="Est. Shelf Profit Potential"
          value={formatBDT(totalMarginPotential)}
          sublabel="Retail minus cost value"
          icon={FileSpreadsheet}
          tone="deep"
        />
        <StatCard
          label="Expiry Loss Saved (30d)"
          value={formatBDT(13350)}
          trend={{ text: 'SDG 12.3 impact', positive: true }}
          sublabel={`${sales.length} counter sales logged`}
          icon={Leaf}
          tone="emerald"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h2 className="text-sm font-bold text-[#17231D]">Inventory Value by Category</h2>
          <p className="text-xs text-[#738078] mb-4">Stock cost vs retail value (BDT)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryBreakdown} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="shortName" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v: number) => formatBDT(v)}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Bar dataKey="stockValue" name="Cost Value" fill="#104B36" radius={[6, 6, 0, 0]} />
                <Bar dataKey="retailPotential" name="Retail Value" fill="#16A36A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h2 className="text-sm font-bold text-[#17231D]">Monthly Profit &amp; Waste Saved</h2>
          <p className="text-xs text-[#738078] mb-4">Weekly progression in BDT</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_SALES_SERIES} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v: number) => formatBDT(v)}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Bar dataKey="profit" name="Est. Profit" fill="#16A36A" radius={[6, 6, 0, 0]} />
                <Bar dataKey="wasteSaved" name="Expiry Loss Saved" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
