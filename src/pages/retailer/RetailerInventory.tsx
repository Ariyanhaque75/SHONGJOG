import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Edit3,
  Eye,
  PackagePlus,
  Search,
  Trash2,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { Modal } from '../../components/common/Modal';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { DemandClassification, ProductCategory, RetailerProduct, StockStatus } from '../../types';
import {
  PRODUCT_CATEGORIES,
  formatBDT,
  formatDateShort,
  getDaysRemaining,
  getStockStatus,
} from '../../utils/formatters';

type SortField = 'name' | 'sellingPrice' | 'currentStock' | 'expiryDate';

const EMPTY_FORM: Omit<RetailerProduct, 'id'> = {
  name: '',
  bnName: '',
  brand: '',
  category: 'Beverages',
  sku: '',
  batchNumber: 'BCH-2612-NEW',
  purchasePrice: 0,
  sellingPrice: 0,
  currentStock: 0,
  minStockLevel: 15,
  unit: 'Pack',
  expiryDate: '2027-06-30',
  weeklyUnitsSold: 0,
  demandClass: 'Fast Moving',
};

export const RetailerInventory: React.FC = () => {
  const {
    retailerProducts,
    addRetailerProduct,
    updateRetailerProduct,
    deleteRetailerProduct,
  } = useShongjog();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortAsc, setSortAsc] = useState(true);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<RetailerProduct | null>(null);
  const [formState, setFormState] = useState<Omit<RetailerProduct, 'id'>>(EMPTY_FORM);

  const [detailProduct, setDetailProduct] = useState<RetailerProduct | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RetailerProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return retailerProducts
      .filter((p) => {
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q);
        const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
        const status = getStockStatus(p.currentStock, p.minStockLevel);
        const matchesStatus = statusFilter === 'All' || status === statusFilter;
        return matchesSearch && matchesCat && matchesStatus;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === 'name') cmp = a.name.localeCompare(b.name);
        if (sortField === 'sellingPrice') cmp = a.sellingPrice - b.sellingPrice;
        if (sortField === 'currentStock') cmp = a.currentStock - b.currentStock;
        if (sortField === 'expiryDate') cmp = a.expiryDate.localeCompare(b.expiryDate);
        return sortAsc ? cmp : -cmp;
      });
  }, [retailerProducts, search, categoryFilter, statusFilter, sortField, sortAsc]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormState({
      ...EMPTY_FORM,
      sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    setFormModalOpen(true);
  };

  const openEditModal = (product: RetailerProduct) => {
    setEditingProduct(product);
    const { id: _id, ...rest } = product;
    setFormState(rest);
    setFormModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) return;
    if (editingProduct) {
      updateRetailerProduct({ ...formState, id: editingProduct.id });
    } else {
      addRetailerProduct(formState);
    }
    setFormModalOpen(false);
  };

  const statusTone = (status: StockStatus) =>
    status === 'In Stock' ? 'success' : status === 'Low Stock' ? 'warning' : 'danger';

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">My Inventory</h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Search, update, and monitor your Mudi Dokan stock levels and expiry dates.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <PackagePlus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#738078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name, brand, or SKU / barcode..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
          />
        </div>
        <div className="flex flex-wrap gap-2.5">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl text-[#17231D] focus:outline-none focus:border-[#16A36A]"
          >
            <option value="All">All Categories</option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-[#F7F9F7] border border-slate-200 rounded-xl text-[#17231D] focus:outline-none focus:border-[#16A36A]"
          >
            <option value="All">All Stock Statuses</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          icon={PackagePlus}
          title="No matching products found"
          description="Try clearing your search or category filter, or add a new FMCG product to your shop catalog."
          action={
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategoryFilter('All');
                setStatusFilter('All');
              }}
              className="px-4 py-2 rounded-xl bg-[#16A36A] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                  <th className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => toggleSort('name')}
                      className="inline-flex items-center gap-1 hover:text-[#17231D]"
                    >
                      Product <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-3">Category</th>
                  <th className="py-3.5 px-3">SKU</th>
                  <th className="py-3.5 px-3 text-right">Purchase</th>
                  <th className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('sellingPrice')}
                      className="inline-flex items-center gap-1 hover:text-[#17231D]"
                    >
                      Selling <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('currentStock')}
                      className="inline-flex items-center gap-1 hover:text-[#17231D]"
                    >
                      Stock <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('expiryDate')}
                      className="inline-flex items-center gap-1 hover:text-[#17231D]"
                    >
                      Expiry <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.map((product) => {
                  const status = getStockStatus(product.currentStock, product.minStockLevel);
                  const daysLeft = getDaysRemaining(product.expiryDate);
                  return (
                    <tr key={product.id} className="hover:bg-[#F7F9F7]/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <ProductThumb category={product.category} name={product.name} />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#17231D] truncate max-w-[220px]">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-[#738078] font-bengali">
                              {product.bnName || product.brand}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-[#738078] whitespace-nowrap">
                        {product.category}
                      </td>
                      <td className="py-3.5 px-3 font-mono text-xs text-[#738078] whitespace-nowrap">
                        {product.sku}
                      </td>
                      <td className="py-3.5 px-3 text-right tabular-nums text-xs text-[#738078]">
                        {formatBDT(product.purchasePrice)}
                      </td>
                      <td className="py-3.5 px-3 text-right tabular-nums font-semibold text-[#17231D]">
                        {formatBDT(product.sellingPrice)}
                      </td>
                      <td className="py-3.5 px-3 text-right tabular-nums">
                        <span className="font-semibold text-[#17231D]">{product.currentStock}</span>
                        <span className="text-[11px] text-[#738078] ml-1">
                          / min {product.minStockLevel}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <div className="text-xs text-[#17231D]">
                          {formatDateShort(product.expiryDate)}
                        </div>
                        <div
                          className={`text-[11px] font-medium ${
                            daysLeft < 0
                              ? 'text-red-600'
                              : daysLeft <= 7
                              ? 'text-amber-600'
                              : 'text-[#738078]'
                          }`}
                        >
                          {daysLeft < 0 ? 'Expired' : `${daysLeft}d left`}
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <Badge tone={statusTone(status)}>{status}</Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setDetailProduct(product)}
                            className="p-1.5 rounded-lg text-[#738078] hover:text-[#17231D] hover:bg-slate-100"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            className="p-1.5 rounded-lg text-[#738078] hover:text-[#16A36A] hover:bg-[#EBF8F2]"
                            title="Edit Product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(product)}
                            className="p-1.5 rounded-lg text-[#738078] hover:text-red-600 hover:bg-red-50"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      <Modal
        open={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        subtitle="Update retail SKU pricing, stock threshold, and batch expiry date."
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={() => setFormModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-[#17231D] bg-white hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="retailer-product-form"
              className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold"
            >
              {editingProduct ? 'Save Changes' : 'Add Product'}
            </button>
          </>
        }
      >
        <form id="retailer-product-form" onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={formState.name}
              onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
              placeholder="e.g., PRAN Mango Juice 250ml"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Brand</label>
            <input
              type="text"
              value={formState.brand}
              onChange={(e) => setFormState((s) => ({ ...s, brand: e.target.value }))}
              placeholder="e.g., PRAN Foods"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Category</label>
            <select
              value={formState.category}
              onChange={(e) =>
                setFormState((s) => ({ ...s, category: e.target.value as ProductCategory }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            >
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              SKU / Barcode
            </label>
            <input
              type="text"
              required
              value={formState.sku}
              onChange={(e) => setFormState((s) => ({ ...s, sku: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Batch Number</label>
            <input
              type="text"
              value={formState.batchNumber}
              onChange={(e) => setFormState((s) => ({ ...s, batchNumber: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Purchase Price (BDT)
            </label>
            <input
              type="number"
              min={0}
              required
              value={formState.purchasePrice}
              onChange={(e) =>
                setFormState((s) => ({ ...s, purchasePrice: Number(e.target.value) }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Selling Price (BDT)
            </label>
            <input
              type="number"
              min={1}
              required
              value={formState.sellingPrice}
              onChange={(e) =>
                setFormState((s) => ({ ...s, sellingPrice: Number(e.target.value) }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Current Stock
            </label>
            <input
              type="number"
              min={0}
              required
              value={formState.currentStock}
              onChange={(e) =>
                setFormState((s) => ({ ...s, currentStock: Number(e.target.value) }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Minimum Stock Level
            </label>
            <input
              type="number"
              min={1}
              required
              value={formState.minStockLevel}
              onChange={(e) =>
                setFormState((s) => ({ ...s, minStockLevel: Number(e.target.value) }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Unit</label>
            <input
              type="text"
              value={formState.unit}
              onChange={(e) => setFormState((s) => ({ ...s, unit: e.target.value }))}
              placeholder="Bottle / Pack / Bag"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Expiry Date</label>
            <input
              type="date"
              required
              value={formState.expiryDate}
              onChange={(e) => setFormState((s) => ({ ...s, expiryDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Demand Classification
            </label>
            <select
              value={formState.demandClass}
              onChange={(e) =>
                setFormState((s) => ({
                  ...s,
                  demandClass: e.target.value as DemandClassification,
                }))
              }
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            >
              <option value="High Demand">High Demand</option>
              <option value="Fast Moving">Fast Moving</option>
              <option value="Slow Moving">Slow Moving</option>
              <option value="Low Demand">Low Demand</option>
            </select>
          </div>
        </form>
      </Modal>

      {/* Product Details Modal */}
      <Modal
        open={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        title={detailProduct?.name || 'Product Details'}
        subtitle={detailProduct?.bnName || detailProduct?.brand}
      >
        {detailProduct && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#F7F9F7] border border-slate-200/80">
              <ProductThumb category={detailProduct.category} name={detailProduct.name} size="lg" />
              <div>
                <Badge tone={statusTone(getStockStatus(detailProduct.currentStock, detailProduct.minStockLevel))}>
                  {getStockStatus(detailProduct.currentStock, detailProduct.minStockLevel)}
                </Badge>
                <p className="text-xs text-[#738078] mt-1.5">
                  SKU: <span className="font-mono text-[#17231D]">{detailProduct.sku}</span> · Batch{' '}
                  {detailProduct.batchNumber}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl border border-slate-200">
                <p className="text-xs text-[#738078]">Purchase Price</p>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {formatBDT(detailProduct.purchasePrice)}
                </p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200">
                <p className="text-xs text-[#738078]">Selling Price</p>
                <p className="font-bold text-[#16A36A] mt-0.5">
                  {formatBDT(detailProduct.sellingPrice)}
                </p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200">
                <p className="text-xs text-[#738078]">Current Stock</p>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {detailProduct.currentStock} {detailProduct.unit}s
                </p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200">
                <p className="text-xs text-[#738078]">Total Stock Value</p>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {formatBDT(detailProduct.currentStock * detailProduct.purchasePrice)}
                </p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200">
                <p className="text-xs text-[#738078]">Expiry Date</p>
                <p className="font-bold text-[#17231D] mt-0.5">
                  {formatDateShort(detailProduct.expiryDate)}
                </p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200">
                <p className="text-xs text-[#738078]">Demand Velocity</p>
                <p className="font-bold text-[#17231D] mt-0.5">{detailProduct.demandClass}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteRetailerProduct(deleteTarget.id)}
        title="Delete Product from Inventory"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? This will remove the item from your active shop list.`}
        confirmLabel="Delete Product"
      />
    </div>
  );
};
