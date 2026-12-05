import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Save, Store } from 'lucide-react';
import { useShongjog } from '../../context/ShongjogContext';

export const RetailerSettings: React.FC = () => {
  const navigate = useNavigate();
  const { shopSettings, updateShopSettings, addToast, setActiveRole } = useShongjog();
  const [form, setForm] = useState(shopSettings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateShopSettings(form);
    addToast({
      type: 'success',
      title: 'Shop settings updated',
      description: 'Your retailer profile and alert preferences are saved for this session.',
    });
  };

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Retailer Settings</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Configure shop details, stock warning thresholds, and demo portal preferences.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-5"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#17231D]">Shop Profile</h2>
            <p className="text-xs text-[#738078]">Displayed on wholesale orders &amp; reports</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Shop Name</label>
            <input
              type="text"
              value={form.shopName}
              onChange={(e) => setForm((s) => ({ ...s, shopName: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Owner Name</label>
            <input
              type="text"
              value={form.ownerName}
              onChange={(e) => setForm((s) => ({ ...s, ownerName: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Phone Number</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Expiry Warning Window (Days)
            </label>
            <input
              type="number"
              min={3}
              max={60}
              value={form.expiryWarningDays}
              onChange={(e) => setForm((s) => ({ ...s, expiryWarningDays: Number(e.target.value) }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Shop Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm((s) => ({ ...s, address: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-xs font-medium text-[#17231D] pt-1">
          <input
            type="checkbox"
            checked={form.autoDiscountAlert}
            onChange={(e) => setForm((s) => ({ ...s, autoDiscountAlert: e.target.checked }))}
            className="rounded border-slate-300 text-[#16A36A] focus:ring-[#16A36A]"
          />
          Suggest automatic clearance discounts for items expiring within 7 days
        </label>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveRole('distributor');
              navigate('/distributor');
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#104B36] hover:bg-[#EBF8F2] inline-flex items-center gap-1.5"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Switch to Distributor Portal
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
