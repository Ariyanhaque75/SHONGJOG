import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertOctagon,
  CalendarClock,
  CheckCircle2,
  Clock,
  Leaf,
  Percent,
  PhoneCall,
  Trash2,
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { ExpiryBucket } from '../../types';
import {
  formatBDT,
  formatDateShort,
  getDaysRemaining,
  getExpiryBucket,
  getExpiryRecommendation,
} from '../../utils/formatters';

export const RetailerExpiryMonitor: React.FC = () => {
  const navigate = useNavigate();
  const {
    retailerProducts,
    applyExpiryDiscount,
    removeExpiredProduct,
    addToast,
  } = useShongjog();

  const [bucketFilter, setBucketFilter] = useState<'All' | ExpiryBucket>('All');

  const enriched = useMemo(() => {
    return retailerProducts
      .filter((p) => p.currentStock > 0)
      .map((p) => {
        const daysRemaining = getDaysRemaining(p.expiryDate);
        const bucket = getExpiryBucket(daysRemaining);
        const rec = getExpiryRecommendation(daysRemaining);
        const stockValue = p.currentStock * p.purchasePrice;
        return { ...p, daysRemaining, bucket, rec, stockValue };
      })
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, [retailerProducts]);

  const counts = useMemo(() => {
    const expired = enriched.filter((i) => i.bucket === 'Expired');
    const within7 = enriched.filter((i) => i.bucket === 'Within 7 Days');
    const within30 = enriched.filter((i) => i.bucket === 'Within 30 Days');
    const safe = enriched.filter((i) => i.bucket === 'Safe');
    const atRiskValue = [...expired, ...within7, ...within30].reduce(
      (sum, i) => sum + i.stockValue,
      0
    );
    return { expired, within7, within30, safe, atRiskValue };
  }, [enriched]);

  const visibleRows = useMemo(() => {
    if (bucketFilter === 'All') return enriched;
    return enriched.filter((i) => i.bucket === bucketFilter);
  }, [enriched, bucketFilter]);

  const immediateAttention = useMemo(
    () => enriched.filter((i) => i.daysRemaining <= 7),
    [enriched]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EBF8F2] text-[#104B36] text-[11px] font-semibold mb-1.5">
            <Leaf className="w-3 h-3 text-[#16A36A]" />
            <span>SDG 12.3 Waste Prevention Engine</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Expiry Monitor</h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Catch near-expiry batches early, apply shelf discounts, and prevent avoidable losses.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-right">
          <p className="text-[11px] text-[#738078]">Stock Value Requiring Monitoring</p>
          <p className="text-base font-bold text-amber-700 tabular-nums">
            {formatBDT(counts.atRiskValue)}
          </p>
        </div>
      </div>

      {/* 4 Expiry Bucket Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Expired Products"
          value={counts.expired.length}
          sublabel="Remove from shelf immediately"
          icon={AlertOctagon}
          tone="danger"
          onClick={() => setBucketFilter(bucketFilter === 'Expired' ? 'All' : 'Expired')}
        />
        <StatCard
          label="Expiring Within 7 Days"
          value={counts.within7.length}
          sublabel="Discount or prioritize sale"
          icon={Clock}
          tone="amber"
          onClick={() =>
            setBucketFilter(bucketFilter === 'Within 7 Days' ? 'All' : 'Within 7 Days')
          }
        />
        <StatCard
          label="Expiring Within 30 Days"
          value={counts.within30.length}
          sublabel="Monitor sell-through rate"
          icon={CalendarClock}
          tone="neutral"
          onClick={() =>
            setBucketFilter(bucketFilter === 'Within 30 Days' ? 'All' : 'Within 30 Days')
          }
        />
        <StatCard
          label="Safe Inventory"
          value={counts.safe.length}
          sublabel="30+ days shelf life"
          icon={CheckCircle2}
          tone="emerald"
          onClick={() => setBucketFilter(bucketFilter === 'Safe' ? 'All' : 'Safe')}
        />
      </div>

      {/* Visual Expiry Timeline & Immediate Attention */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h2 className="text-sm font-bold text-[#17231D]">Visual Expiry Timeline</h2>
          <p className="text-xs text-[#738078] mb-4">
            Distribution of active batches across shelf-life horizons
          </p>
          <div className="space-y-3">
            {[
              {
                label: 'Expired (< 0 days)',
                count: counts.expired.length,
                color: 'bg-red-500',
                bg: 'bg-red-50',
              },
              {
                label: 'Critical (0–7 days)',
                count: counts.within7.length,
                color: 'bg-amber-500',
                bg: 'bg-amber-50',
              },
              {
                label: 'Watchlist (8–30 days)',
                count: counts.within30.length,
                color: 'bg-sky-500',
                bg: 'bg-sky-50',
              },
              {
                label: 'Safe (30+ days)',
                count: counts.safe.length,
                color: 'bg-[#16A36A]',
                bg: 'bg-[#EBF8F2]',
              },
            ].map((row) => {
              const pct = enriched.length > 0 ? Math.round((row.count / enriched.length) * 100) : 0;
              return (
                <div key={row.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#17231D]">{row.label}</span>
                    <span className="font-semibold text-[#738078]">
                      {row.count} batches ({pct}%)
                    </span>
                  </div>
                  <div className={`w-full h-2.5 rounded-full ${row.bg} overflow-hidden`}>
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${Math.max(pct, row.count > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Immediate Attention Required</h2>
              <p className="text-xs text-[#738078]">
                Products expired or expiring in 7 days — act now to protect revenue
              </p>
            </div>
            <Badge tone="danger">{immediateAttention.length} Urgent</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {immediateAttention.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className={`p-3.5 rounded-xl border ${
                  item.daysRemaining < 0
                    ? 'bg-red-50/70 border-red-200'
                    : 'bg-amber-50/70 border-amber-200'
                } flex flex-col justify-between gap-2.5`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#17231D]">{item.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Batch {item.batchNumber} · {item.currentStock} {item.unit}s (
                      {formatBDT(item.stockValue)})
                    </p>
                  </div>
                  <Badge tone={item.daysRemaining < 0 ? 'danger' : 'warning'}>
                    {item.daysRemaining < 0
                      ? `Expired ${Math.abs(item.daysRemaining)}d ago`
                      : `${item.daysRemaining}d left`}
                  </Badge>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-black/5">
                  <span className="text-[11px] font-semibold text-[#17231D]">
                    {item.rec.action}
                  </span>
                  {item.daysRemaining < 0 ? (
                    <button
                      type="button"
                      onClick={() => removeExpiredProduct(item.id)}
                      className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-semibold"
                    >
                      Clear Batch
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => applyExpiryDiscount(item.id, 15)}
                      disabled={Boolean(item.discountPercent)}
                      className="px-2.5 py-1 rounded-lg bg-[#16A36A] hover:bg-[#104B36] disabled:opacity-50 text-white text-[11px] font-semibold"
                    >
                      {item.discountPercent ? `${item.discountPercent}% Off Active` : '15% Discount'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bucket Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(['All', 'Expired', 'Within 7 Days', 'Within 30 Days', 'Safe'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setBucketFilter(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              bucketFilter === tab
                ? 'bg-[#104B36] text-white border-[#104B36]'
                : 'bg-white text-[#738078] border-slate-200 hover:text-[#17231D]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Full Expiry Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3.5 px-4">Product Name</th>
                <th className="py-3.5 px-3">Batch No.</th>
                <th className="py-3.5 px-3 text-right">Quantity</th>
                <th className="py-3.5 px-3">Expiry Date</th>
                <th className="py-3.5 px-3">Days Remaining</th>
                <th className="py-3.5 px-3 text-right">Est. Stock Value</th>
                <th className="py-3.5 px-3">Recommended Action</th>
                <th className="py-3.5 px-4 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {visibleRows.map((item) => (
                <tr key={item.id} className="hover:bg-[#F7F9F7]/70">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <ProductThumb category={item.category} name={item.name} size="sm" />
                      <div>
                        <p className="font-semibold text-[#17231D]">{item.name}</p>
                        <p className="text-[11px] text-[#738078]">
                          Selling: {formatBDT(item.sellingPrice)}
                          {item.discountPercent ? ` (${item.discountPercent}% off)` : ''}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-xs text-[#738078]">
                    {item.batchNumber}
                  </td>
                  <td className="py-3.5 px-3 text-right tabular-nums font-medium">
                    {item.currentStock} {item.unit}s
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#17231D]">
                    {formatDateShort(item.expiryDate)}
                  </td>
                  <td className="py-3.5 px-3">
                    <Badge
                      tone={
                        item.bucket === 'Expired'
                          ? 'danger'
                          : item.bucket === 'Within 7 Days'
                          ? 'warning'
                          : item.bucket === 'Within 30 Days'
                          ? 'info'
                          : 'success'
                      }
                    >
                      {item.daysRemaining < 0
                        ? `Expired (${Math.abs(item.daysRemaining)}d ago)`
                        : `${item.daysRemaining} days`}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 text-right font-semibold text-[#17231D] tabular-nums">
                    {formatBDT(item.stockValue)}
                  </td>
                  <td className="py-3.5 px-3 text-xs font-medium text-[#17231D]">
                    {item.rec.action}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    {item.bucket === 'Expired' ? (
                      <button
                        type="button"
                        onClick={() => removeExpiredProduct(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    ) : item.bucket === 'Within 7 Days' ? (
                      <button
                        type="button"
                        onClick={() => applyExpiryDiscount(item.id, 15)}
                        disabled={Boolean(item.discountPercent)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EBF8F2] hover:bg-[#D1F2E4] disabled:opacity-50 text-[#104B36] text-xs font-semibold"
                      >
                        <Percent className="w-3.5 h-3.5" />
                        {item.discountPercent ? 'Discounted' : 'Apply 15%'}
                      </button>
                    ) : item.bucket === 'Within 30 Days' ? (
                      <button
                        type="button"
                        onClick={() => {
                          addToast({
                            type: 'info',
                            title: 'Distributor Exchange Request Logged',
                            description: `Sent batch replacement inquiry for ${item.name} (${item.batchNumber}).`,
                          });
                          navigate('/retailer/distributors');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        Contact Supplier
                      </button>
                    ) : (
                      <span className="text-xs text-[#738078]">No action needed</span>
                    )}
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
