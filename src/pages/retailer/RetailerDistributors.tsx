import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Star,
  UserCheck,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { useShongjog } from '../../context/ShongjogContext';
import { Distributor } from '../../types';
import { formatBDT } from '../../utils/formatters';

export const RetailerDistributors: React.FC = () => {
  const navigate = useNavigate();
  const { distributors, addToast } = useShongjog();
  const [selectedDist, setSelectedDist] = useState<Distributor | null>(null);
  const [contactDist, setContactDist] = useState<Distributor | null>(null);
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactDist || !messageText.trim()) return;
    addToast({
      type: 'success',
      title: `Message sent to ${contactDist.contactPerson}`,
      description: `${contactDist.businessName} will respond via SHONGJOG Connect.`,
    });
    setMessageText('');
    setContactDist(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">My Distributors</h1>
        <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
          Directory of connected wholesale suppliers serving your retail store.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {distributors.map((dist) => (
          <div
            key={dist.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#EBF8F2] text-[#16A36A] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#17231D]">{dist.businessName}</h2>
                    <p className="text-xs text-[#738078]">
                      Contact: {dist.contactPerson} · {dist.area}
                    </p>
                  </div>
                </div>
                <Badge tone="emerald">{dist.connectionStatus}</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#738078] pt-1">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span className="text-[#17231D] font-medium">{dist.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    {dist.rating} rating · {dist.totalOrdersPlaced} orders
                  </span>
                </div>
                <div className="sm:col-span-2 flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#738078] shrink-0 mt-0.5" />
                  <span>{dist.address}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {dist.categories.map((cat) => (
                  <Badge key={cat} tone="neutral">
                    {cat}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-[#738078]">
                Delivery: <strong className="text-[#17231D]">{dist.deliveryTime}</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDist(dist)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#17231D]"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={() => setContactDist(dist)}
                  className="px-3 py-1.5 rounded-xl bg-[#EBF8F2] hover:bg-[#D1F2E4] text-[#104B36] text-xs font-semibold inline-flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Contact
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/retailer/orders')}
                  className="px-3 py-1.5 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-xs font-semibold"
                >
                  Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View Distributor Details Modal */}
      <Modal
        open={Boolean(selectedDist)}
        onClose={() => setSelectedDist(null)}
        title={selectedDist?.businessName || ''}
        subtitle={selectedDist?.area}
      >
        {selectedDist && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-xs text-[#738078]">Key Contact</p>
                <p className="font-semibold text-[#17231D] mt-0.5 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#16A36A]" />
                  {selectedDist.contactPerson}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-xs text-[#738078]">Phone</p>
                <p className="font-semibold text-[#17231D] mt-0.5">{selectedDist.phone}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-xs text-[#738078]">Min Order Value</p>
                <p className="font-semibold text-[#17231D] mt-0.5">
                  {formatBDT(selectedDist.minOrderValue)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F9F7]">
                <p className="text-xs text-[#738078]">Delivery Window</p>
                <p className="font-semibold text-[#17231D] mt-0.5">{selectedDist.deliveryTime}</p>
              </div>
            </div>
            <div className="p-3 rounded-xl border border-slate-200">
              <p className="text-xs text-[#738078]">Warehouse / Office Address</p>
              <p className="text-xs font-medium text-[#17231D] mt-1">{selectedDist.address}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Simulated Contact Modal */}
      <Modal
        open={Boolean(contactDist)}
        onClose={() => setContactDist(null)}
        title={`Message ${contactDist?.businessName || ''}`}
        subtitle={`Direct trade inquiry to ${contactDist?.contactPerson || ''} (${contactDist?.phone || ''})`}
      >
        <form onSubmit={handleSendMessage} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              'Request urgent restock quote',
              'Report near-expiry batch for exchange',
              'Confirm today delivery schedule',
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMessageText(preset)}
                className="px-2.5 py-1 rounded-lg bg-[#F7F9F7] border border-slate-200 text-xs text-[#104B36] hover:bg-[#EBF8F2]"
              >
                {preset}
              </button>
            ))}
          </div>
          <textarea
            rows={4}
            required
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Write your message or stock request..."
            className="w-full p-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#16A36A]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setContactDist(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#104B36] text-white text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Send Message
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
