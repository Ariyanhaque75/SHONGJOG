import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Save, Truck } from 'lucide-react';
import { useShongjog } from '../../context/ShongjogContext';

export const DistributorSettings: React.FC = () => {
  const navigate = useNavigate();
  const { distributorSettings, updateDistributorSettings, addToast, setActiveRole } =
    useShongjog();
  const [form, setForm] = useState(distributorSettings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateDistributorSettings(form);
    addToast({
      type: 'success',
      title: 'Distributor settings saved',
      description: 'Hub profile and dispatch preferences updated.',
    });
  };

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Distributor Settings</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Manage distribution hub details, delivery windows, and portal switching.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-5"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#104B36] text-white flex items-center justify-center">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#17231D]">Distribution Hub Profile</h2>
            <p className="text-xs text-[#738078]">Shown to connected retail partners</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Company Name</label>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => setForm((s) => ({ ...s, companyName: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Manager Name</label>
            <input
              type="text"
              value={form.managerName}
              onChange={(e) => setForm((s) => ({ ...s, managerName: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">Phone</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Default Delivery Window
            </label>
            <input
              type="text"
              value={form.defaultDeliveryWindow}
              onChange={(e) => setForm((s) => ({ ...s, defaultDeliveryWindow: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#17231D] mb-1">
              Warehouse Address
            </label>
            <input
              type="text"
              value={form.warehouseAddress}
              onChange={(e) => setForm((s) => ({ ...s, warehouseAddress: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveRole('retailer');
              navigate('/retailer');
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#104B36] hover:bg-[#EBF8F2] inline-flex items-center gap-1.5"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Switch to Retailer Portal
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
