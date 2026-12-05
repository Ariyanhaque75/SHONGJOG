import React, { useMemo } from 'react';
import { AlertTriangle, CalendarClock, Plus } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { formatDateShort, getDaysRemaining } from '../../utils/formatters';

export const DistributorStockAlerts: React.FC = () => {
  const { distributorProducts, recordStockMovement } = useShongjog();

  const lowStockList = useMemo(
    () => distributorProducts.filter((p) => p.availableQuantity <= p.minStockThreshold),
    [distributorProducts]
  );

  const expiryAlerts = useMemo(
    () =>
      distributorProducts
        .filter((p) => getDaysRemaining(p.expiryDate) <= 60)
        .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate)),
    [distributorProducts]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Warehouse Stock Alerts</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Proactively replenish low warehouse SKUs and prioritize near-expiry wholesale batches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h2 className="text-sm font-bold text-[#17231D]">Low-Stock Wholesale SKUs</h2>
            </div>
            <Badge tone="warning">{lowStockList.length} Alerts</Badge>
          </div>

          <div className="space-y-3">
            {lowStockList.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ProductThumb category={p.category} name={p.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17231D] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Available: {p.availableQuantity} {p.unit}s · Threshold: {p.minStockThreshold}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    recordStockMovement({
                      productId: p.id,
                      type: 'Incoming',
                      quantity: 80,
                      reference: `GRN-${Math.floor(9100 + Math.random() * 800)}`,
                      notes: 'Quick factory replenishment from Stock Alerts',
                    })
                  }
                  className="px-3 py-1.5 rounded-lg bg-[#16A36A] hover:bg-[#104B36] text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Restock +80
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-red-500" />
              <h2 className="text-sm font-bold text-[#17231D]">Batch Expiry Watchlist</h2>
            </div>
            <Badge tone="danger">{expiryAlerts.length} Batches</Badge>
          </div>

          <div className="space-y-3">
            {expiryAlerts.map((p) => {
              const days = getDaysRemaining(p.expiryDate);
              return (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl bg-[#F7F9F7] border border-slate-200/80 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17231D] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#738078]">
                      Batch {p.batchNumber} · {p.availableQuantity} {p.unit}s · Exp{' '}
                      {formatDateShort(p.expiryDate)}
                    </p>
                  </div>
                  <Badge tone={days <= 10 ? 'danger' : 'warning'}>{days}d left</Badge>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
