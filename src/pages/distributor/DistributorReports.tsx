import React from 'react';
import { Download, Leaf, PackageCheck, TrendingUp } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { useShongjog } from '../../context/ShongjogContext';
import { formatBDT } from '../../utils/formatters';

export const DistributorReports: React.FC = () => {
  const { distributorProducts, orders, retailers, addToast } = useShongjog();

  const totalInventoryCost = distributorProducts.reduce(
    (s, p) => s + p.availableQuantity * p.purchasePrice,
    0
  );

  const exportCsv = () => {
    const header = 'SKU,Name,Category,AvailableQty,WholesalePrice,ExpiryDate\n';
    const rows = distributorProducts
      .map(
        (p) =>
          `"${p.sku}","${p.name}","${p.category}",${p.availableQuantity},${p.wholesalePrice},${p.expiryDate}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'shongjog-distributor-warehouse-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    addToast({
      type: 'success',
      title: 'Warehouse report exported',
      description: 'Downloaded shongjog-distributor-warehouse-report.csv',
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#17231D]">Distribution Reports</h1>
          <p className="text-xs sm:text-sm text-[#738078] mt-0.5">
            Supply chain fulfillment metrics, warehouse valuation, and SDG 12.3 batch dispatch
            efficiency.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="px-4 py-2.5 rounded-xl bg-[#104B36] hover:bg-[#16A36A] text-white text-sm font-semibold inline-flex items-center gap-2 self-start"
        >
          <Download className="w-4 h-4" />
          <span>Export Warehouse CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Warehouse Stock Cost"
          value={formatBDT(totalInventoryCost)}
          sublabel={`${distributorProducts.length} active SKUs`}
          icon={PackageCheck}
          tone="deep"
        />
        <StatCard
          label="Order Fulfillment Rate"
          value="97.4%"
          trend={{ text: `${orders.length} active orders tracked`, positive: true }}
          icon={TrendingUp}
          tone="emerald"
        />
        <StatCard
          label="FEFO Waste Reduction"
          value={formatBDT(64200)}
          sublabel={`Across ${retailers.length} partner stores`}
          icon={Leaf}
          tone="emerald"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-3">
        <h2 className="text-sm font-bold text-[#17231D]">
          SDG 12.3 Supply Chain Loss Prevention Summary
        </h2>
        <p className="text-xs text-[#738078] leading-relaxed">
          By matching First-Expired-First-Out (FEFO) warehouse dispatches with high-velocity retail
          stores on SHONGJOG, short-shelf-life dairy and snack batches reach shoppers faster —
          cutting upstream distributor spoilage and downstream shopkeeper write-offs.
        </p>
      </div>
    </div>
  );
};
