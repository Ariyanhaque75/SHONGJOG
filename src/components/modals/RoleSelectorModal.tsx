import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Store, Truck } from 'lucide-react';
import { Modal } from '../common/Modal';
import { useShongjog } from '../../context/ShongjogContext';
import { UserRole } from '../../types';

interface RoleSelectorModalProps {
  open: boolean;
  onClose: () => void;
}

export const RoleSelectorModal: React.FC<RoleSelectorModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { setActiveRole, shopSettings, distributorSettings } = useShongjog();

  const handleSelect = (role: UserRole) => {
    setActiveRole(role);
    onClose();
    navigate(role === 'retailer' ? '/retailer' : '/distributor');
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Choose Your SHONGJOG Demo Portal"
      subtitle="Frontend prototype access — no login credentials required. Switch anytime."
      size="lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handleSelect('retailer')}
          className="group text-left p-5 rounded-xl border-2 border-slate-200 hover:border-[#16A36A] bg-white hover:bg-[#EBF8F2]/40 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center">
                <Store className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EBF8F2] text-[#104B36]">
                Mudi Dokan
              </span>
            </div>
            <h4 className="mt-4 text-base font-bold text-[#17231D]">Continue as Retailer</h4>
            <p className="mt-1 text-xs text-[#738078] leading-relaxed">
              Manage daily shop inventory, record POS sales, track near-expiry batches, order from
              distributors, and maintain your customer notebook.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-[#17231D]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A]" />
                <span>Demo Shop: {shopSettings.shopName}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A]" />
                <span>22 Bangladeshi FMCG SKUs & Expiry Alerts</span>
              </div>
            </div>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A36A] group-hover:translate-x-0.5 transition-transform">
            <span>Enter Retailer Portal</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('distributor')}
          className="group text-left p-5 rounded-xl border-2 border-slate-200 hover:border-[#104B36] bg-white hover:bg-slate-50 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-[#104B36] text-white flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#17231D]">
                Wholesaler
              </span>
            </div>
            <h4 className="mt-4 text-base font-bold text-[#17231D]">Continue as Distributor</h4>
            <p className="mt-1 text-xs text-[#738078] leading-relaxed">
              Oversee warehouse stock & batches, fulfill incoming retailer orders, manage your
              retailer network, and analyze wholesale revenue.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-[#17231D]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#104B36]" />
                <span>Demo Hub: {distributorSettings.companyName}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#104B36]" />
                <span>Live Order Sync with Retailer Portal</span>
              </div>
            </div>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#104B36] group-hover:translate-x-0.5 transition-transform">
            <span>Enter Distributor Portal</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      </div>
    </Modal>
  );
};
