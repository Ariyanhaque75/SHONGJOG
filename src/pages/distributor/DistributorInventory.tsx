import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Boxes,
  CalendarClock,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { StatCard } from '../../components/common/StatCard';
import { useShongjog } from '../../context/ShongjogContext';
import { StockMovement } from '../../types';
import { formatDateShort, getDaysRemaining } from '../../utils/formatters';

export const DistributorInventory: React.FC = () => {
  const { distributorProducts, stockMovements, recordStockMovement } = useShongjog();
  const [modalOpen, setModalOpen] = useState(false);

  const [moveForm, setMoveForm] = useState<{
    productId: string;
    type: StockMovement['type'];
    quantity: number;
    reference: string;
    notes: string;
  }>({
    productId: distributorProducts[0]?.id || '',
    type: 'Incoming',
    quantity: 50,
    reference: 'GRN-9091',
    notes: 'Factory replenishment batch arrived',
  });

  const stats = useMemo(() => {
    const totalCases = distributorProducts.reduce((s, p) => s + p.availableQuantity, 0);
    const lowStockCount = distributorProducts.filter(
      (p) => p.availableQuantity <= p.minStockThreshold
    ).length;
    const healthyCount = distributorProducts.length - lowStockCount;
    const nearExpiryBatches = distributorProducts.filter(
      (p) => getDaysRemaining(p.expiryDate) <= 30
    ).length;

    const incomingTotal = stockMovements
      .filter((m) => m.type === 'Incoming')
      .reduce((s, m) => s + Math.abs(m.quantity), 0);
    const outgoingTotal = stockMovements
      .filter((m) => m.type === 'Outgoing')
      .reduce((s, m) => s + Math.abs(m.quantity), 0);

    return {
      totalCases,
      lowStockCount,
      healthyCount,
      nearExpiryBatches,
      incomingTotal,
      outgoingTotal,
      healthChart: [
        { name: 'Healthy Stock', value: healthyCount, color: '#16A36A' },
        { name: 'Low Stock', value: lowStockCount, color: '#F59E0B' },
      ],
    };
  }, [distributorProducts, stockMovements]);

  const handleRecordMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moveForm.productId || moveForm.quantity === 0) return;
    recordStockMovement(moveForm);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            Warehouse Inventory Management
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Track incoming factory arrivals, outgoing retailer dispatches, and batch expiry health.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold inline-flex items-center gap-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Log Stock Movement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Available Warehouse Stock"
          value={stats.totalCases.toLocaleString()}
          sublabel="Total cases & bales"
          icon={Boxes}
          tone="deep"
        />
        <StatCard
          label="Incoming Stock (Recent)"
          value={`+${stats.incomingTotal}`}
          sublabel="Factory GRN arrivals"
          icon={ArrowDownLeft}
          tone="emerald"
        />
        <StatCard
          label="Outgoing Stock (Recent)"
          value={stats.outgoingTotal}
          sublabel="Dispatched to retailers"
          icon={ArrowUpRight}
          tone="neutral"
        />
        <StatCard
          label="Near-Expiry Batches"
          value={stats.nearExpiryBatches}
          sublabel="Within 30 days"
          icon={CalendarClock}
          tone="danger"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Inventory Health Pie */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h2 className="text-sm font-bold text-[#17231D]">Warehouse Stock Health</h2>
          <p className="text-xs text-[#738078]">SKUs above vs below safety threshold</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.healthChart}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                >
                  {stats.healthChart.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {stats.healthChart.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                </div>
                <span className="font-bold">{item.value} SKUs</span>
              </div>
            ))}
          </div>
        </div>

        {/* Batch Expiry Watch */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">Warehouse Batch Expiry Monitor</h2>
              <p className="text-xs text-[#738078]">Earliest expiring wholesale lots</p>
            </div>
            <RefreshCw className="w-4 h-4 text-[#738078]" />
          </div>
          <div className="space-y-2.5">
            {[...distributorProducts]
              .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
              .slice(0, 5)
              .map((p) => {
                const days = getDaysRemaining(p.expiryDate);
                return (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl bg-[#F7F9F7] border border-slate-200/70 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#17231D] truncate">{p.name}</p>
                      <p className="text-[11px] text-[#738078]">
                        Batch {p.batchNumber} · {p.availableQuantity} {p.unit}s · Exp:{' '}
                        {formatDateShort(p.expiryDate)}
                      </p>
                    </div>
                    <Badge tone={days <= 10 ? 'danger' : days <= 30 ? 'warning' : 'success'}>
                      {days}d left
                    </Badge>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Stock Movement History Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-[#17231D]">Stock Movement History</h2>
          <p className="text-xs text-[#738078]">Audit log of warehouse arrivals and dispatches</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3 px-4">Date &amp; Time</th>
                <th className="py-3 px-3">Product</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3 text-right">Qty</th>
                <th className="py-3 px-3">Reference</th>
                <th className="py-3 px-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {stockMovements.map((m) => (
                <tr key={m.id} className="hover:bg-[#F7F9F7]/70">
                  <td className="py-3 px-4 text-xs text-[#738078] whitespace-nowrap">{m.date}</td>
                  <td className="py-3 px-3 font-medium text-[#17231D]">{m.productName}</td>
                  <td className="py-3 px-3">
                    <Badge
                      tone={
                        m.type === 'Incoming'
                          ? 'success'
                          : m.type === 'Outgoing'
                          ? 'info'
                          : 'warning'
                      }
                    >
                      {m.type}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-right font-bold tabular-nums">
                    {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
                  </td>
                  <td className="py-3 px-3 font-mono text-xs text-[#738078]">{m.reference}</td>
                  <td className="py-3 px-4 text-xs text-[#738078]">{m.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Movement Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Log Warehouse Stock Movement"
        subtitle="Update available inventory and append to movement log."
      >
        <form onSubmit={handleRecordMovement} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Product</label>
            <select
              value={moveForm.productId}
              onChange={(e) => setMoveForm((f) => ({ ...f, productId: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            >
              {distributorProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.availableQuantity} {p.unit}s)
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">
                Movement Type
              </label>
              <select
                value={moveForm.type}
                onChange={(e) =>
                  setMoveForm((f) => ({ ...f, type: e.target.value as StockMovement['type'] }))
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
              >
                <option value="Incoming">Incoming</option>
                <option value="Outgoing">Outgoing</option>
                <option value="Adjustment">Adjustment</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">Quantity</label>
              <input
                type="number"
                required
                value={moveForm.quantity}
                onChange={(e) => setMoveForm((f) => ({ ...f, quantity: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Reference ID</label>
            <input
              type="text"
              value={moveForm.reference}
              onChange={(e) => setMoveForm((f) => ({ ...f, reference: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Notes</label>
            <input
              type="text"
              value={moveForm.notes}
              onChange={(e) => setMoveForm((f) => ({ ...f, notes: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold"
            >
              Save Movement
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
