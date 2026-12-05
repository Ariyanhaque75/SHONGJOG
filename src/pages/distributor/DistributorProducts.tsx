import React, { useMemo, useState } from 'react';
import { Edit3, PackagePlus, Search, Trash2 } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { Modal } from '../../components/common/Modal';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { DistributorProduct, ProductCategory } from '../../types';
import {
  PRODUCT_CATEGORIES,
  formatBDT,
  formatDateShort,
  getDaysRemaining,
} from '../../utils/formatters';

const EMPTY_DIST_PROD: Omit<DistributorProduct, 'id'> = {
  distributorId: 'dist-01',
  name: '',
  brand: '',
  category: 'Beverages',
  sku: '',
  batchNumber: 'WB-2612-NEW',
  purchasePrice: 0,
  wholesalePrice: 0,
  mrp: 0,
  availableQuantity: 0,
  minStockThreshold: 50,
  unit: 'Case',
  packSize: '24 x 250ml',
  expiryDate: '2027-07-30',
  monthlyUnitsSold: 0,
};

export const DistributorProducts: React.FC = () => {
  const {
    distributorProducts,
    addDistributorProduct,
    updateDistributorProduct,
    deleteDistributorProduct,
  } = useShongjog();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<DistributorProduct | null>(null);
  const [form, setForm] = useState<Omit<DistributorProduct, 'id'>>(EMPTY_DIST_PROD);
  const [deleteTarget, setDeleteTarget] = useState<DistributorProduct | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return distributorProducts.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      const matchCat = catFilter === 'All' || p.category === catFilter;
      return matchQ && matchCat;
    });
  }, [distributorProducts, search, catFilter]);

  const openAdd = () => {
    setEditing(null);
    setForm({
      ...EMPTY_DIST_PROD,
      sku: `W-SKU-${Math.floor(100 + Math.random() * 899)}`,
    });
    setModalOpen(true);
  };

  const openEdit = (p: DistributorProduct) => {
    setEditing(p);
    const { id: _id, ...rest } = p;
    setForm(rest);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      updateDistributorProduct({ ...form, id: editing.id });
    } else {
      addDistributorProduct(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
            My Wholesale Products
          </h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Manage bulk SKUs, wholesale pricing, batch expiry, and available warehouse cartons.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold inline-flex items-center gap-2 self-start"
        >
          <PackagePlus className="w-4 h-4" />
          <span>Add Wholesale Product</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#738078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search wholesale products by name, brand, or SKU..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
        >
          <option value="All">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-3">SKU</th>
                <th className="py-3.5 px-3 text-right">Purchase</th>
                <th className="py-3.5 px-3 text-right">Wholesale</th>
                <th className="py-3.5 px-3 text-right">Available Qty</th>
                <th className="py-3.5 px-3">Batch Expiry</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((p) => {
                const days = getDaysRemaining(p.expiryDate);
                const low = p.availableQuantity <= p.minStockThreshold;
                return (
                  <tr key={p.id} className="hover:bg-[#F7F9F7]/70">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <ProductThumb category={p.category} name={p.name} />
                        <div>
                          <p className="font-semibold text-[#17231D]">{p.name}</p>
                          <p className="text-[11px] text-[#738078]">
                            {p.brand} · {p.packSize}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-xs text-[#738078]">{p.category}</td>
                    <td className="py-3.5 px-3 font-mono text-xs text-[#738078]">{p.sku}</td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-xs text-[#738078]">
                      {formatBDT(p.purchasePrice)}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums font-bold text-[#104B36]">
                      {formatBDT(p.wholesalePrice)}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      <Badge tone={low ? 'warning' : 'success'}>
                        {p.availableQuantity} {p.unit}s
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3 text-xs">
                      <div className="text-[#17231D]">{formatDateShort(p.expiryDate)}</div>
                      <div className={days <= 14 ? 'text-red-600 font-medium' : 'text-[#738078]'}>
                        {days}d remaining
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-1.5 rounded-lg text-[#738078] hover:text-[#16A36A] hover:bg-[#EBF8F2]"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(p)}
                        className="p-1.5 rounded-lg text-[#738078] hover:text-red-600 hover:bg-red-50 ml-1"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Wholesale SKU' : 'Add Wholesale SKU'}
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="dist-product-form"
              className="px-4 py-2 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold"
            >
              {editing ? 'Save Changes' : 'Add SKU'}
            </button>
          </>
        }
      >
        <form id="dist-product-form" onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Product Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g., Coca-Cola 250ml PET (Case of 24)"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Brand</label>
            <input
              type="text"
              value={form.brand}
              onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as ProductCategory }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            >
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">SKU</label>
            <input
              type="text"
              required
              value={form.sku}
              onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Pack Size</label>
            <input
              type="text"
              value={form.packSize}
              onChange={(e) => setForm((f) => ({ ...f, packSize: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Purchase Price (BDT)</label>
            <input
              type="number"
              min={0}
              value={form.purchasePrice}
              onChange={(e) => setForm((f) => ({ ...f, purchasePrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Wholesale Price (BDT)</label>
            <input
              type="number"
              min={1}
              value={form.wholesalePrice}
              onChange={(e) => setForm((f) => ({ ...f, wholesalePrice: Number(e.target.value) }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Available Quantity</label>
            <input
              type="number"
              min={0}
              value={form.availableQuantity}
              onChange={(e) => setForm((f) => ({ ...f, availableQuantity: Number(e.target.value) }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Expiry Date</label>
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) => setForm((f) => ({ ...f, expiryDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteDistributorProduct(deleteTarget.id)}
        title="Delete Wholesale Product"
        description={`Remove "${deleteTarget?.name}" from your wholesale distribution catalog?`}
        confirmLabel="Delete SKU"
      />
    </div>
  );
};
