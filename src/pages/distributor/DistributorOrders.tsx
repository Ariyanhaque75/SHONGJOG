import React, { useMemo, useState } from 'react';
import { Eye, Search } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { useShongjog } from '../../context/ShongjogContext';
import { Order, OrderStatus } from '../../types';
import { formatBDT } from '../../utils/formatters';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const DistributorOrders: React.FC = () => {
  const { orders, updateOrderStatus } = useShongjog();
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [search, setSearch] = useState('');
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus = statusFilter === 'All' || o.status === statusFilter;
      const matchQ =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.retailerShop.toLowerCase().includes(q) ||
        o.retailerName.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [orders, statusFilter, search]);

  const statusTone = (status: OrderStatus) => {
    if (status === 'Delivered') return 'success';
    if (status === 'Cancelled') return 'danger';
    if (status === 'Pending') return 'warning';
    return 'info';
  };

  const activeDetail = detailOrder
    ? orders.find((o) => o.id === detailOrder.id) || detailOrder
    : null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Orders Management</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Confirm, process, ship, and track wholesale orders from connected retail shops.
        </p>
      </div>

      {/* Status Filter Pills + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...ORDER_STATUSES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                statusFilter === st
                  ? 'bg-[#104B36] text-white border-[#104B36]'
                  : 'bg-white text-[#738078] border-slate-200 hover:text-[#17231D]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-64">
          <Search className="w-4 h-4 text-[#738078] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Order ID or shop..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-3">Retailer</th>
                <th className="py-3.5 px-3">Products</th>
                <th className="py-3.5 px-3 text-right">Qty</th>
                <th className="py-3.5 px-3 text-right">Total Value</th>
                <th className="py-3.5 px-3">Order Date</th>
                <th className="py-3.5 px-3">Update Status</th>
                <th className="py-3.5 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((ord) => {
                const totalQty = ord.items.reduce((s, i) => s + i.quantity, 0);
                return (
                  <tr key={ord.id} className="hover:bg-[#F7F9F7]/70">
                    <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#17231D]">
                      {ord.id}
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="text-xs font-bold text-[#17231D]">{ord.retailerShop}</p>
                      <p className="text-[11px] text-[#738078]">{ord.retailerName}</p>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-[#738078] max-w-[220px] truncate">
                      {ord.items.map((i) => i.productName.split(' (')[0]).join(', ')}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-xs font-semibold">
                      {totalQty}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums font-bold text-[#17231D]">
                      {formatBDT(ord.totalValue)}
                    </td>
                    <td className="py-3.5 px-3 text-xs text-[#738078] whitespace-nowrap">
                      {ord.orderDate}
                    </td>
                    <td className="py-3.5 px-3">
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                        className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-200 bg-[#F7F9F7] text-[#17231D] focus:outline-none focus:border-[#16A36A]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setDetailOrder(ord)}
                        className="p-1.5 rounded-lg text-[#738078] hover:text-[#104B36] hover:bg-[#EBF8F2]"
                        title="View Order Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      <Modal
        open={Boolean(activeDetail)}
        onClose={() => setDetailOrder(null)}
        title={`Order ${activeDetail?.id || ''}`}
        subtitle={`${activeDetail?.retailerShop || ''} · ${activeDetail?.orderDate || ''}`}
        size="lg"
      >
        {activeDetail && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F7F9F7] border border-slate-200/80 text-xs">
              <div>
                <p className="font-bold text-[#17231D]">{activeDetail.retailerShop}</p>
                <p className="text-[#738078]">
                  {activeDetail.retailerName} · {activeDetail.retailerPhone}
                </p>
                <p className="text-[#738078]">{activeDetail.retailerAddress}</p>
              </div>
              <div className="text-right">
                <Badge tone={statusTone(activeDetail.status)}>{activeDetail.status}</Badge>
                <p className="text-[11px] text-[#738078] mt-1">{activeDetail.paymentTerm}</p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F9F7] text-[#738078]">
                  <tr>
                    <th className="py-2.5 px-3">Product</th>
                    <th className="py-2.5 px-3 text-right">Qty</th>
                    <th className="py-2.5 px-3 text-right">Rate</th>
                    <th className="py-2.5 px-3 text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeDetail.items.map((item) => (
                    <tr key={item.productId}>
                      <td className="py-2.5 px-3 font-medium text-[#17231D]">
                        {item.productName}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {formatBDT(item.unitPrice)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold tabular-nums">
                        {formatBDT(item.totalPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {ORDER_STATUSES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateOrderStatus(activeDetail.id, st)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                      activeDetail.status === st
                        ? 'bg-[#16A36A] text-white border-[#16A36A]'
                        : 'bg-white text-[#738078] border-slate-200 hover:text-[#17231D]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="text-sm font-bold text-[#104B36]">
                Total: {formatBDT(activeDetail.totalValue)}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
