import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  trend?: {
    text: string;
    positive?: boolean;
  };
  icon: LucideIcon;
  tone?: 'emerald' | 'amber' | 'danger' | 'neutral' | 'deep';
  onClick?: () => void;
}

const ICON_TONE: Record<NonNullable<StatCardProps['tone']>, string> = {
  emerald: 'bg-[#EBF8F2] text-[#16A36A]',
  deep: 'bg-[#104B36] text-white',
  amber: 'bg-amber-50 text-amber-600',
  danger: 'bg-red-50 text-red-600',
  neutral: 'bg-slate-100 text-slate-700',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  sublabel,
  trend,
  icon: Icon,
  tone = 'emerald',
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-card transition-all ${
        onClick ? 'cursor-pointer hover:border-[#16A36A]/50 hover:shadow-elevated' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#738078] uppercase tracking-wider truncate">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold text-[#17231D] tracking-tight tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${ICON_TONE[tone]}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {(sublabel || trend) && (
        <div className="mt-3 flex items-center justify-between gap-2 text-xs">
          {trend ? (
            <span
              className={`font-medium ${
                trend.positive === false ? 'text-red-600' : 'text-[#16A36A]'
              }`}
            >
              {trend.text}
            </span>
          ) : (
            <span />
          )}
          {sublabel && <span className="text-[#738078] truncate">{sublabel}</span>}
        </div>
      )}
    </div>
  );
};
