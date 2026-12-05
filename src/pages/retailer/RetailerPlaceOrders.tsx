import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  Truck,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { ProductThumb } from '../../components/common/ProductThumb';
import { useShongjog } from '../../context/ShongjogContext';
import { Order, OrderItem } from '../../types';
import { formatBDT } from '../../utils/formatters';

export const RetailerPlaceOrders: React.FC = () => {
  const navigate = useNavigate();
  const {
    distributors,
    distributorProducts,
    orders,
    placeOrder,
    setActiveRole,
  } = useShongjog();

  const [selectedDistributorId, setSelectedDistributorId] = useState<string>(
    distributors[0]?.id || 'dist-01'
  );
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [paymentTerm, setPaymentTerm] = useState<Order['paymentTerm']>('Cash on Delivery');
  const [notes, setNotes] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<Order | null>(null);

  const selectedDistributor = distributors.find((d) => d.id === selectedDistributorId);

  const availableCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return distributorProducts.filter((p) => {
      const matchesDist = p.distributorId === selectedDistributorId;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesDist && matchesQuery;
    });
  }, [distributorProducts, selectedDistributorId, search]);

  const handleSelectDistributor = (distId: string) => {
    setSelectedDistributorId(distId);
    setCart({});
    setSubmittedOrder(null);
  };

  const adjustCart = (productId: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[productId] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const cartItems: OrderItem[] = useMemo(() => {
    return Object.entries(cart)
      .map(([productId, qty]) => {
        const prod = distributorProducts.find((p) => p.id === productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          productName: prod.name,
          sku: prod.sku,
          quantity: qty,
          unitPrice: prod.wholesalePrice,
          totalPrice: prod.wholesalePrice * qty,
          unit: prod.unit,
        };
      })
      .filter((x): x is OrderItem => x !== null);
  }, [cart, distributorProducts]);

  const cartTotal = cartItems.reduce((sum, i) => sum + i.totalPrice, 0);

  const handleSubmitOrder = () => {
    if (cartItems.length === 0) return;
    const created = placeOrder({
      distributorId: selectedDistributorId,
      items: cartItems,
      paymentTerm,
      notes,
    });
    setSubmittedOrder(created);
    setCart({});
    setNotes('');
  };

  const myRecentOrders = orders.filter((o) => o.retailerId === 'ret-01');

  if (submittedOrder) {
    return (
      <div className="max-w-2xl mx-auto py-8 animate-fade-in">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-elevated text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <Badge tone="emerald">Demo Order Submitted</Badge>
            <h1 className="mt-2 text-2xl font-bold text-[#17231D]">
              Order {submittedOrder.id} Confirmed
            </h1>
            <p className="text-sm text-[#738078] mt-1">
              Dispatched to <strong>{submittedOrder.distributorName}</strong>. Expected delivery:{' '}
              {submittedOrder.expectedDelivery}.
            </p>
          </div>

          <div className="bg-[#F7F9F7] rounded-xl border border-slate-200/80 p-4 text-left space-y-2">
            {submittedOrder.items.map((item) => (
              <div key={item.productId} className="flex justify-between text-xs">
                <span className="text-[#17231D] font-medium">
                  {item.quantity} × {item.productName}
                </span>
                <span className="font-semibold text-[#17231D] tabular-nums">
                  {formatBDT(item.totalPrice)}
                </span>
              </div>
            ))}
            <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-[#104B36]">
              <span>Total Order Value ({submittedOrder.paymentTerm})</span>
              <span>{formatBDT(submittedOrder.totalValue)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSubmittedOrder(null)}
              className="px-5 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold"
            >
              Place Another Order
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveRole('distributor');
                navigate('/distributor/orders');
              }}
              className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-[#17231D]"
            >
              View in Distributor Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">
          Place Wholesale Orders
        </h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Select a connected distributor, browse wholesale case rates, and submit restock orders.
        </p>
      </div>

      {/* Distributor Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {distributors.map((dist) => {
          const active = dist.id === selectedDistributorId;
          return (
            <button
              key={dist.id}
              type="button"
              onClick={() => handleSelectDistributor(dist.id)}
              className={`text-left p-4 rounded-2xl border transition-all ${
                active
                  ? 'bg-[#EBF8F2] border-[#16A36A] shadow-card'
                  : 'bg-white border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#17231D] truncate">
                  {dist.businessName}
                </span>
                <Truck
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-[#16A36A]' : 'text-[#738078]'
                  }`}
                />
              </div>
              <p className="text-[11px] text-[#738078] mt-1">{dist.deliveryTime}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {dist.categories.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[#104B36] font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Catalog + Cart Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Wholesale Catalog */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[#17231D]">
                {selectedDistributor?.businessName} Catalog
              </h2>
              <p className="text-xs text-[#738078]">
                Contact: {selectedDistributor?.contactPerson} ({selectedDistributor?.phone}) · Min
                Order {formatBDT(selectedDistributor?.minOrderValue || 1500)}
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#738078] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search wholesale SKUs..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
              />
            </div>
          </div>

          {availableCatalog.length === 0 ? (
            <EmptyState
              icon={ShoppingCart}
              title="No matching wholesale items"
              description="Try another search keyword or switch to another connected distributor above."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableCatalog.map((prod) => {
                const qtyInCart = cart[prod.id] || 0;
                return (
                  <div
                    key={prod.id}
                    className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <ProductThumb category={prod.category} name={prod.name} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#17231D] leading-snug">{prod.name}</p>
                        <p className="text-[11px] text-[#738078] mt-0.5">
                          {prod.brand} · {prod.packSize}
                        </p>
                        <p className="text-[11px] text-[#738078]">
                          Available: {prod.availableQuantity} {prod.unit}s
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-base font-bold text-[#16A36A] tabular-nums">
                          {formatBDT(prod.wholesalePrice)}
                          <span className="text-[11px] font-normal text-[#738078]">
                            {' '}
                            / {prod.unit}
                          </span>
                        </p>
                        <p className="text-[10px] text-[#738078]">
                          MRP Value: {formatBDT(prod.mrp)}
                        </p>
                      </div>

                      {qtyInCart === 0 ? (
                        <button
                          type="button"
                          onClick={() => adjustCart(prod.id, 1)}
                          className="px-3.5 py-2 rounded-xl bg-[#EBF8F2] hover:bg-[#16A36A] text-[#104B36] hover:text-white text-xs font-semibold transition-colors inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 bg-[#F7F9F7] border border-slate-200 rounded-xl p-1">
                          <button
                            type="button"
                            onClick={() => adjustCart(prod.id, -1)}
                            className="p-1 rounded-lg hover:bg-white text-[#17231D]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-6 text-center tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustCart(prod.id, 1)}
                            className="p-1 rounded-lg hover:bg-white text-[#17231D]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Cart Summary Panel */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card sticky top-20 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#17231D]">Order Cart Summary</h2>
            <Badge tone="emerald">{cartItems.length} SKUs</Badge>
          </div>

          {cartItems.length === 0 ? (
            <p className="text-xs text-[#738078] py-6 text-center bg-[#F7F9F7] rounded-xl border border-dashed border-slate-200">
              Add wholesale cases or cartons from the catalog to build your order.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="p-2.5 rounded-xl bg-[#F7F9F7] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#17231D] truncate">
                      {item.productName}
                    </p>
                    <p className="text-[11px] text-[#738078]">
                      {item.quantity} {item.unit} × {formatBDT(item.unitPrice)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-[#17231D] tabular-nums">
                      {formatBDT(item.totalPrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustCart(item.productId, -item.quantity)}
                      className="p-1 text-[#738078] hover:text-red-600"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">
                Payment Term
              </label>
              <select
                value={paymentTerm}
                onChange={(e) => setPaymentTerm(e.target.value as Order['paymentTerm'])}
                className="w-full px-3 py-2 text-xs bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="7-Day Credit">7-Day Credit</option>
                <option value="bKash Business">bKash Business</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#17231D] mb-1">
                Delivery Note (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Morning delivery before 11 AM"
                className="w-full px-3 py-2 text-xs bg-[#F7F9F7] border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-[#EBF8F2] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#104B36]">Total Order Value</span>
              <span className="text-lg font-bold text-[#104B36] tabular-nums">
                {formatBDT(cartTotal)}
              </span>
            </div>

            <button
              type="button"
              disabled={cartItems.length === 0}
              onClick={handleSubmitOrder}
              className="w-full py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] disabled:opacity-45 text-white text-sm font-semibold transition-colors"
            >
              Submit Demo Order
            </button>
          </div>
        </div>
      </div>

      {/* My Recent Orders */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-[#17231D]">My Submitted Wholesale Orders</h2>
          <p className="text-xs text-[#738078]">Synced live with Distributor Portal</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-[#738078]">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-3">Distributor</th>
                <th className="py-3 px-3">Items</th>
                <th className="py-3 px-3">Order Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Total Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {myRecentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F7F9F7]/70">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#17231D]">
                    {ord.id}
                  </td>
                  <td className="py-3 px-3 text-xs font-medium text-[#17231D]">
                    {ord.distributorName}
                  </td>
                  <td className="py-3 px-3 text-xs text-[#738078]">
                    {ord.items.map((i) => `${i.quantity}× ${i.productName.split(' (')[0]}`).join(', ')}
                  </td>
                  <td className="py-3 px-3 text-xs text-[#738078]">{ord.orderDate}</td>
                  <td className="py-3 px-3">
                    <Badge
                      tone={
                        ord.status === 'Delivered'
                          ? 'success'
                          : ord.status === 'Cancelled'
                          ? 'danger'
                          : ord.status === 'Pending'
                          ? 'warning'
                          : 'info'
                      }
                    >
                      {ord.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-[#17231D] tabular-nums">
                    {formatBDT(ord.totalValue)}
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
