import React, { useMemo } from 'react';
import { Banknote, ClipboardCheck, TrendingUp, Wallet } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ProductThumb } from '../../components/common/ProductThumb';
import { StatCard } from '../../components/common/StatCard';
import { useShongjog } from '../../context/ShongjogContext';
import { DISTRIBUTOR_MONTHLY_REVENUE } from '../../data/mockSales';
import { formatBDT } from '../../utils/formatters';

export const DistributorSalesRevenue: React.FC = () => {
  const { orders, retailers, distributorProducts } = useShongjog();

  const stats = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const sessionOrderValue = activeOrders.reduce((s, o) => s + o.totalValue, 0);
    const dailyRevenue = 68450 + sessionOrderValue * 0.25;
    const weeklyRevenue = 492000 + sessionOrderValue;
    const monthlyRevenue = 2140000 + sessionOrderValue;
    const totalOrders = 218 + orders.length;
    const avgOrderValue =
      activeOrders.length > 0 ? sessionOrderValue / activeOrders.length : 13500;

    return {
      dailyRevenue,
      weeklyRevenue,
      monthlyRevenue,
      totalOrders,
      avgOrderValue,
    };
  }, [orders]);

  const topRetailers = useMemo(
    () => [...retailers].sort((a, b) => b.totalPurchases - a.totalPurchases).slice(0, 5),
    [retailers]
  );

  const bestSellingProducts = useMemo(
    () =>
      [...distributorProducts]
        .sort((a, b) => b.monthlyUnitsSold * b.wholesalePrice - a.monthlyUnitsSold * a.wholesalePrice)
        .slice(0, 5),
    [distributorProducts]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Sales &amp; Revenue</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Track daily, weekly, and monthly wholesale turnover and top retail accounts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          label="Daily Revenue"
          value={formatBDT(stats.dailyRevenue)}
          trend={{ text: '+9.4% vs avg', positive: true }}
          icon={Banknote}
          tone="emerald"
        />
        <StatCard
          label="Weekly Revenue"
          value={formatBDT(stats.weeklyRevenue)}
          trend={{ text: '+12.1% WoW', positive: true }}
          icon={TrendingUp}
          tone="deep"
        />
        <StatCard
          label="Monthly Revenue"
          value={formatBDT(stats.monthlyRevenue)}
          sublabel="December cycle"
          icon={Wallet}
          tone="emerald"
        />
        <StatCard
          label="Total Orders"
          value={stats.totalOrders}
          sublabel="Confirmed & delivered"
          icon={ClipboardCheck}
          tone="neutral"
        />
        <StatCard
          label="Avg Order Value"
          value={formatBDT(stats.avgOrderValue)}
          sublabel="Per retailer invoice"
          icon={Banknote}
          tone="deep"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
        <div className="mb-4">
          <h2 className="text-sm font-bold text-[#17231D]">Monthly Revenue &amp; Order Volume</h2>
          <p className="text-xs text-[#738078]">6-month wholesale distribution performance</p>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DISTRIBUTOR_MONTHLY_REVENUE} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#738078' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#738078' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `৳${(v / 100000).toFixed(0)}L`}
              />
              <Tooltip
                formatter={(v: number, name: string) => [
                  name === 'revenue' ? formatBDT(v) : v,
                  name === 'revenue' ? 'Revenue' : 'Orders',
                ]}
                contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px' }}
              />
              <Bar dataKey="revenue" fill="#16A36A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h2 className="text-sm font-bold text-[#17231D] mb-4">Top-Performing Retailers</h2>
          <div className="space-y-3">
            {topRetailers.map((ret, idx) => (
              <div
                key={ret.id}
                className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[#104B36] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17231D] truncate">{ret.shopName}</p>
                    <p className="text-[11px] text-[#738078]">
                      {ret.area} · {ret.totalOrders} orders
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#16A36A] tabular-nums shrink-0">
                  {formatBDT(ret.totalPurchases)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h2 className="text-sm font-bold text-[#17231D] mb-4">Best-Selling Products</h2>
          <div className="space-y-3">
            {bestSellingProducts.map((p) => (
              <div
                key={p.id}
                className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ProductThumb category={p.category} name={p.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17231D] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      {p.monthlyUnitsSold} {p.unit}s sold this month
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#104B36] tabular-nums shrink-0">
                  {formatBDT(p.monthlyUnitsSold * p.wholesalePrice)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
