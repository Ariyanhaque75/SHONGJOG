import React, { useMemo, useState } from 'react';
import { MapPin, Phone, Plus, Search, Store, User } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { useShongjog } from '../../context/ShongjogContext';
import { RetailerProfile } from '../../types';
import { formatBDT } from '../../utils/formatters';

export const DistributorRetailers: React.FC = () => {
  const { retailers, orders, addRetailerConnection } = useShongjog();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRetailer, setSelectedRetailer] = useState<RetailerProfile | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newRetailer, setNewRetailer] = useState({
    shopName: '',
    ownerName: '',
    phone: '+880 17',
    address: '',
    area: 'Mirpur',
    accountStatus: 'Active' as RetailerProfile['accountStatus'],
    creditLimit: 30000,
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return retailers.filter((r) => {
      const matchQ =
        !q ||
        r.shopName.toLowerCase().includes(q) ||
        r.ownerName.toLowerCase().includes(q) ||
        r.area.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || r.accountStatus === statusFilter;
      return matchQ && matchStatus;
    });
  }, [retailers, search, statusFilter]);

  const handleAddRetailer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRetailer.shopName.trim()) return;
    addRetailerConnection(newRetailer);
    setNewRetailer({
      shopName: '',
      ownerName: '',
      phone: '+880 17',
      address: '',
      area: 'Mirpur',
      accountStatus: 'Active',
      creditLimit: 30000,
    });
    setAddModalOpen(false);
  };

  const retailerOrders = selectedRetailer
    ? orders.filter((o) => o.retailerId === selectedRetailer.id)
    : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Retailer Network</h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Manage connected Mudi Dokans, credit limits, and wholesale order activity.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold inline-flex items-center gap-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add Demo Retailer</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#738078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search retailer shop, owner name, or area..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl"
        >
          <option value="All">All Account Statuses</option>
          <option value="Preferred">Preferred</option>
          <option value="Active">Active</option>
          <option value="Review">Review</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3.5 px-4">Shop Name</th>
                <th className="py-3.5 px-3">Owner</th>
                <th className="py-3.5 px-3">Phone</th>
                <th className="py-3.5 px-3">Area / Address</th>
                <th className="py-3.5 px-3">Connected</th>
                <th className="py-3.5 px-3 text-right">Orders</th>
                <th className="py-3.5 px-3 text-right">Total Purchases</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((ret) => (
                <tr key={ret.id} className="hover:bg-[#F7F9F7]/70">
                  <td className="py-3.5 px-4 font-semibold text-[#17231D]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center shrink-0">
                        <Store className="w-4 h-4" />
                      </div>
                      <span>{ret.shopName}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#17231D]">{ret.ownerName}</td>
                  <td className="py-3.5 px-3 text-xs text-[#738078] whitespace-nowrap">{ret.phone}</td>
                  <td className="py-3.5 px-3 text-xs text-[#738078] max-w-[200px] truncate">
                    {ret.address}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#738078] whitespace-nowrap">
                    {ret.connectedDate}
                  </td>
                  <td className="py-3.5 px-3 text-right tabular-nums font-medium">
                    {ret.totalOrders}
                  </td>
                  <td className="py-3.5 px-3 text-right tabular-nums font-bold text-[#104B36]">
                    {formatBDT(ret.totalPurchases)}
                  </td>
                  <td className="py-3.5 px-3">
                    <Badge
                      tone={
                        ret.accountStatus === 'Preferred'
                          ? 'emerald'
                          : ret.accountStatus === 'Active'
                          ? 'info'
                          : 'warning'
                      }
                    >
                      {ret.accountStatus}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedRetailer(ret)}
                      className="px-3 py-1.5 rounded-lg bg-[#F7F9F7] hover:bg-[#EBF8F2] text-xs font-semibold text-[#104B36]"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Retailer Profile Modal */}
      <Modal
        open={Boolean(selectedRetailer)}
        onClose={() => setSelectedRetailer(null)}
        title={selectedRetailer?.shopName || ''}
        subtitle={`${selectedRetailer?.area || ''} · Connected ${selectedRetailer?.connectedDate || ''}`}
        size="lg"
      >
        {selectedRetailer && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-[#738078]">Owner</p>
                <p className="font-semibold text-[#17231D] mt-0.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#16A36A]" />
                  {selectedRetailer.ownerName}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-[#738078]">Contact</p>
                <p className="font-semibold text-[#17231D] mt-0.5 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#16A36A]" />
                  {selectedRetailer.phone}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-[#738078]">Credit Limit</p>
                <p className="font-semibold text-[#104B36] mt-0.5">
                  {formatBDT(selectedRetailer.creditLimit)}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 text-xs flex items-center gap-2 text-[#738078]">
              <MapPin className="w-4 h-4 text-[#16A36A] shrink-0" />
              <span>{selectedRetailer.address}</span>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#738078] mb-2">
                Recent Order Activity
              </h4>
              {retailerOrders.length === 0 ? (
                <p className="text-xs text-[#738078] py-4 text-center bg-[#F7F9F7] rounded-xl">
                  Historical purchase volume: {formatBDT(selectedRetailer.totalPurchases)} across{' '}
                  {selectedRetailer.totalOrders} completed orders.
                </p>
              ) : (
                <div className="space-y-2">
                  {retailerOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-3 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#17231D]">
                          {ord.id} ({ord.orderDate})
                        </p>
                        <p className="text-[#738078]">
                          {ord.items.map((i) => `${i.quantity}× ${i.productName.split(' (')[0]}`).join(', ')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#17231D]">{formatBDT(ord.totalValue)}</p>
                        <Badge tone={ord.status === 'Delivered' ? 'success' : 'info'}>
                          {ord.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Add Demo Retailer Connection Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Demo Retailer Connection"
        subtitle="Onboard a new retail shop into your distribution network."
      >
        <form onSubmit={handleAddRetailer} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Shop Name *</label>
            <input
              type="text"
              required
              value={newRetailer.shopName}
              onChange={(e) => setNewRetailer((r) => ({ ...r, shopName: e.target.value }))}
              placeholder="e.g., Padma Store & Traders"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">Owner Name *</label>
              <input
                type="text"
                required
                value={newRetailer.ownerName}
                onChange={(e) => setNewRetailer((r) => ({ ...r, ownerName: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">Phone *</label>
              <input
                type="text"
                required
                value={newRetailer.phone}
                onChange={(e) => setNewRetailer((r) => ({ ...r, phone: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">Area</label>
              <input
                type="text"
                value={newRetailer.area}
                onChange={(e) => setNewRetailer((r) => ({ ...r, area: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">
                Credit Limit (BDT)
              </label>
              <input
                type="number"
                value={newRetailer.creditLimit}
                onChange={(e) => setNewRetailer((r) => ({ ...r, creditLimit: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Address</label>
            <input
              type="text"
              value={newRetailer.address}
              onChange={(e) => setNewRetailer((r) => ({ ...r, address: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold"
            >
              Connect Retailer
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
