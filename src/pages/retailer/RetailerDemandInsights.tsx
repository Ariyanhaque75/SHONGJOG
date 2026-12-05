import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Flame,
  PackageCheck,
  RefreshCw,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '../../components/common/Badge';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { CATEGORY_DEMAND_COMPARISON } from '../../data/mockSales';
import { DemandClassification } from '../../types';
import { formatBDT, formatDateShort, getDaysRemaining } from '../../utils/formatters';

const DEMAND_FORECAST_SERIES = [
  { day: 'Dec 1', actual: 11200, forecast: 11400 },
  { day: 'Dec 3', actual: 13400, forecast: 13100 },
  { day: 'Dec 5', actual: 12464, forecast: 12800 },
  { day: 'Dec 7 (Proj)', actual: null, forecast: 14900 },
  { day: 'Dec 9 (Proj)', actual: null, forecast: 15600 },
  { day: 'Dec 11 (Proj)', actual: null, forecast: 16400 },
];

export const RetailerDemandInsights: React.FC = () => {
  const navigate = useNavigate();
  const { retailerProducts } = useShongjog();
  const [classFilter, setClassFilter] = useState<'All' | DemandClassification>('All');

  const classifiedProducts = useMemo(() => {
    if (classFilter === 'All') return retailerProducts;
    return retailerProducts.filter((p) => p.demandClass === classFilter);
  }, [retailerProducts, classFilter]);

  const restockRecommendations = useMemo(() => {
    return retailerProducts
      .filter((p) => p.currentStock <= p.minStockLevel * 1.2)
      .slice(0, 5)
      .map((p) => ({
        product: p,
        suggestedQty: Math.max(12, p.minStockLevel * 2 - p.currentStock),
      }));
  }, [retailerProducts]);

  const expiryRisks = useMemo(() => {
    return retailerProducts
      .filter((p) => {
        const days = getDaysRemaining(p.expiryDate);
        return p.currentStock > 0 && days >= 0 && days <= 25;
      })
      .sort((a, b) => getDaysRemaining(a.expiryDate) - getDaysRemaining(b.expiryDate))
      .slice(0, 4);
  }, [retailerProducts]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header + Simulated AI Notice */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#104B36] text-emerald-100 text-[11px] font-semibold mb-1.5">
            <BrainCircuit className="w-3.5 h-3.5 text-emerald-300" />
            <span>Simulated AI Intelligence Preview</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            Demand Insights &amp; Smart Restocking
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Illustrative prototype intelligence demonstrating demand forecasting, expiry risk
            detection, and restock recommendations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/retailer/orders')}
          className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 self-start"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Go to Place Orders</span>
        </button>
      </div>

      {/* Simulated AI Insights Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: TrendingUp,
            tone: 'emerald',
            title: 'Beverages +16% This Week',
            text: 'Your beverage category has experienced a 16% increase in sales this week. Expected demand for bottled water may increase over the next 7 days.',
          },
          {
            icon: Flame,
            tone: 'amber',
            title: 'Weekend Dairy Surge',
            text: 'Milk products are moving faster than usual. Recommended restock: 24 units of Fresh Pasteurized Milk 1L before the weekend.',
          },
          {
            icon: AlertTriangle,
            tone: 'danger',
            title: 'Low-Stock Risk Detected',
            text: 'Three high-velocity products (Mum Water 500ml, Vim Bar 300g, Savlon 100ml) have critical stock and may run out within 48 hours.',
          },
          {
            icon: TrendingDown,
            tone: 'neutral',
            title: 'Slow-Moving Snack Capital',
            text: 'Your snack category contains slow-moving inventory (Ruchi Chanachur & Potato Crackers). Bundle with beverages to speed up turnover.',
          },
        ].map((card) => {
          const Icon = card.icon;
          const badgeTone =
            card.tone === 'emerald'
              ? 'emerald'
              : card.tone === 'amber'
              ? 'warning'
              : card.tone === 'danger'
              ? 'danger'
              : 'neutral';
          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <Badge tone={badgeTone}>
                    <Sparkles className="w-3 h-3" />
                    AI Insight (Mock)
                  </Badge>
                  <Icon className="w-4 h-4 text-[#738078]" />
                </div>
                <h3 className="text-sm font-bold text-[#17231D]">{card.title}</h3>
                <p className="mt-1.5 text-xs text-[#738078] leading-relaxed">{card.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts: Demand Forecasting + Category Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">
                A. 7-Day Demand Forecasting (Illustrative)
              </h2>
              <p className="text-xs text-[#738078]">
                Historical daily sales vs projected upcoming demand curve
              </p>
            </div>
            <Badge tone="emerald">+18% Projected</Badge>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DEMAND_FORECAST_SERIES} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `৳${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v: number, name: string) => [
                    formatBDT(v),
                    name === 'actual' ? 'Historical Sales' : 'Projected Demand',
                  ]}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="#104B36"
                  strokeDasharray="5 5"
                  strokeWidth={2}
                  fill="#EBF8F2"
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#16A36A"
                  strokeWidth={2.5}
                  fill="#16A36A"
                  fillOpacity={0.18}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Category Demand Comparison</h2>
              <p className="text-xs text-[#738078]">This week vs last week revenue (BDT)</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CATEGORY_DEMAND_COMPARISON}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 10, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#738078' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v: number, name: string) => [
                    formatBDT(v),
                    name === 'thisWeek' ? 'This Week' : 'Last Week',
                  ]}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                />
                <Bar dataKey="thisWeek" fill="#16A36A" radius={[6, 6, 0, 0]} />
                <Bar dataKey="lastWeek" fill="#CBD5CE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* B. Expiry Risk Detection & C. Smart Restocking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">
                B. Expiry Risk Detection
              </h2>
              <p className="text-xs text-[#738078]">
                Batches projected to remain unsold before expiry at current velocity
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/retailer/expiry')}
              className="text-xs font-semibold text-[#16A36A] hover:underline"
            >
              Manage in Expiry Monitor
            </button>
          </div>

          <div className="space-y-3">
            {expiryRisks.map((p) => {
              const days = getDaysRemaining(p.expiryDate);
              const dailyRate = Math.max(0.5, p.weeklyUnitsSold / 7);
              const projectedSold = Math.round(dailyRate * days);
              const atRiskUnits = Math.max(0, p.currentStock - projectedSold);
              const riskTone = days <= 5 ? 'danger' : 'warning';
              return (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl bg-[#F7F9F7] border border-slate-200/80 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17231D] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Qty: {p.currentStock} · Exp: {formatDateShort(p.expiryDate)} · Est.{' '}
                      {atRiskUnits} units at risk
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge tone={riskTone}>{days <= 5 ? 'High Risk' : 'Medium Risk'}</Badge>
                    <p className="text-[11px] text-[#104B36] font-medium mt-1">
                      {days <= 5 ? 'Apply 15% discount' : 'Bundle / Front shelf'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">C. Smart Restocking Queue</h2>
              <p className="text-xs text-[#738078]">
                Suggested replenishment quantities based on 7-day sales velocity
              </p>
            </div>
            <Badge tone="emerald">
              <PackageCheck className="w-3 h-3" />
              {restockRecommendations.length} Items
            </Badge>
          </div>

          <div className="space-y-3">
            {restockRecommendations.map(({ product, suggestedQty }) => (
              <div
                key={product.id}
                className="p-3.5 rounded-xl bg-[#F7F9F7] border border-slate-200/80 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ProductThumb category={product.category} name={product.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17231D] truncate">{product.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Recommended restock: <strong className="text-[#104B36]">{suggestedQty} {product.unit}s</strong> ·
                      Current: {product.currentStock}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/retailer/orders')}
                  className="px-3 py-1.5 rounded-lg bg-[#16A36A] hover:bg-[#104B36] text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1"
                >
                  <span>Order</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* D. Product Performance Intelligence */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-bold text-[#17231D]">
              D. Product Performance Classification
            </h2>
            <p className="text-xs text-[#738078]">
              Filter products by simulated movement &amp; demand tier
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'High Demand', 'Fast Moving', 'Slow Moving', 'Low Demand'] as const).map(
              (cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setClassFilter(cls)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                    classFilter === cls
                      ? 'bg-[#16A36A] text-white border-[#16A36A]'
                      : 'bg-[#F7F9F7] text-[#738078] border-slate-200 hover:text-[#17231D]'
                  }`}
                >
                  {cls}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {classifiedProducts.slice(0, 9).map((p) => {
            const tone =
              p.demandClass === 'High Demand'
                ? 'emerald'
                : p.demandClass === 'Fast Moving'
                ? 'info'
                : p.demandClass === 'Slow Moving'
                ? 'warning'
                : 'danger';
            return (
              <div
                key={p.id}
                className="p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ProductThumb category={p.category} name={p.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#17231D] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      {p.weeklyUnitsSold} sold/wk · Stock: {p.currentStock}
                    </p>
                  </div>
                </div>
                <Badge tone={tone}>{p.demandClass}</Badge>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
