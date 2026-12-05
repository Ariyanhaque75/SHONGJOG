import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  MapPin,
  Phone,
  Search,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { StatCard } from '../../components/common/StatCard';
import { useShongjog } from '../../context/ShongjogContext';
import { Customer } from '../../types';
import { formatBDT } from '../../utils/formatters';

export const RetailerCustomers: React.FC = () => {
  const { customers, addCustomer, recordCustomerPayment } = useShongjog();
  const [search, setSearch] = useState('');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');

  const [newCustomer, setNewCustomer] = useState({
    name: '',
    phone: '+880 17',
    address: '',
    notes: '',
    outstandingBalance: 0,
  });

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.address.toLowerCase().includes(q)
    );
  }, [customers, search]);

  const totalBaki = useMemo(
    () => customers.reduce((sum, c) => sum + c.outstandingBalance, 0),
    [customers]
  );

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer.name.trim()) return;
    addCustomer(newCustomer);
    setNewCustomer({ name: '', phone: '+880 17', address: '', notes: '', outstandingBalance: 0 });
    setAddModalOpen(false);
  };

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;
    const amt = Number(paymentAmount);
    if (amt <= 0) return;
    recordCustomerPayment(selectedCustomer.id, amt);
    setPaymentAmount('');
    setSelectedCustomer(null);
  };

  const activeDetail = selectedCustomer
    ? customers.find((c) => c.id === selectedCustomer.id) || selectedCustomer
    : null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            Customer Notebook (Digital Khata)
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Track regular neighborhood buyers, purchase notes, and illustrative Baki balances.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Customer</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Saved Customers"
          value={customers.length}
          sublabel="Regular neighborhood buyers"
          icon={BookOpen}
          tone="emerald"
        />
        <StatCard
          label="Total Outstanding Balance"
          value={formatBDT(totalBaki)}
          sublabel="Illustrative customer dues"
          icon={Wallet}
          tone="amber"
        />
        <StatCard
          label="Settled Accounts"
          value={customers.filter((c) => c.outstandingBalance === 0).length}
          sublabel="Zero due balance"
          icon={CheckCircle2}
          tone="deep"
        />
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#738078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer by name, phone, or address..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
          />
        </div>
      </div>

      {/* Notebook Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map((cust) => (
          <div
            key={cust.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#17231D]">{cust.name}</h3>
                  <p className="text-xs text-[#738078] flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3 text-[#16A36A]" />
                    {cust.phone}
                  </p>
                </div>
                <Badge tone={cust.outstandingBalance > 0 ? 'warning' : 'success'}>
                  {cust.outstandingBalance > 0
                    ? `Due ${formatBDT(cust.outstandingBalance)}`
                    : 'Settled'}
                </Badge>
              </div>

              <p className="text-xs text-[#738078] flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{cust.address}</span>
              </p>

              {cust.notes && (
                <p className="text-xs text-[#17231D] bg-[#F7F9F7] p-2.5 rounded-xl border border-slate-100">
                  {cust.notes}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-[#738078]">
                Total Spent: <strong className="text-[#17231D]">{formatBDT(cust.totalPurchases)}</strong>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCustomer(cust);
                  setPaymentAmount(String(cust.outstandingBalance || ''));
                }}
                className="px-3 py-1.5 rounded-xl bg-[#EBF8F2] hover:bg-[#16A36A] text-[#104B36] hover:text-white text-xs font-semibold transition-colors"
              >
                Notebook &amp; Dues
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Customer Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Customer to Notebook"
        subtitle="Save a regular customer's contact details and notes."
      >
        <form onSubmit={handleAddCustomer} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Customer Name *
            </label>
            <input
              type="text"
              required
              value={newCustomer.name}
              onChange={(e) => setNewCustomer((c) => ({ ...c, name: e.target.value }))}
              placeholder="e.g., Ashraful Alam"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Phone Number *
            </label>
            <input
              type="text"
              required
              value={newCustomer.phone}
              onChange={(e) => setNewCustomer((c) => ({ ...c, phone: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Address</label>
            <input
              type="text"
              value={newCustomer.address}
              onChange={(e) => setNewCustomer((c) => ({ ...c, address: e.target.value }))}
              placeholder="Block / Road / House"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Opening Balance (BDT, Optional)
            </label>
            <input
              type="number"
              min={0}
              value={newCustomer.outstandingBalance}
              onChange={(e) =>
                setNewCustomer((c) => ({ ...c, outstandingBalance: Number(e.target.value) }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Customer Notes
            </label>
            <textarea
              rows={2}
              value={newCustomer.notes}
              onChange={(e) => setNewCustomer((c) => ({ ...c, notes: e.target.value }))}
              placeholder="Preferences or payment cycle..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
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
              className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold"
            >
              Save Customer
            </button>
          </div>
        </form>
      </Modal>

      {/* Customer Purchase History & Record Payment Modal */}
      <Modal
        open={Boolean(activeDetail)}
        onClose={() => setSelectedCustomer(null)}
        title={activeDetail?.name || ''}
        subtitle={`${activeDetail?.phone || ''} · ${activeDetail?.address || ''}`}
      >
        {activeDetail && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#F7F9F7] border border-slate-200/80 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#738078]">Outstanding Balance</p>
                <p className="text-xl font-bold text-[#17231D] tabular-nums">
                  {formatBDT(activeDetail.outstandingBalance)}
                </p>
              </div>
              {activeDetail.outstandingBalance > 0 && (
                <form onSubmit={handleRecordPayment} className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={activeDetail.outstandingBalance}
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    placeholder="Amount"
                    className="w-24 px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-white"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-[#16A36A] hover:bg-[#104B36] text-white text-xs font-semibold"
                  >
                    Receive Due
                  </button>
                </form>
              )}
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#738078] mb-2">
                Purchase &amp; Payment History
              </h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {activeDetail.purchaseHistory.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#17231D]">{rec.itemsSummary}</p>
                      <p className="text-[#738078]">{rec.date}</p>
                    </div>
                    <div className="text-right tabular-nums">
                      {rec.amount > 0 && (
                        <p className="font-semibold text-[#17231D]">Bill: {formatBDT(rec.amount)}</p>
                      )}
                      {rec.paid > 0 && (
                        <p className="text-[#16A36A] font-medium">Paid: {formatBDT(rec.paid)}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
