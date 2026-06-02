interface AdminMetricCardProps {
  label: string;
  value: string | number;
  icon: string;
  change?: string;
}

export function AdminMetricCard({ label, value, icon, change }: AdminMetricCardProps) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl" aria-hidden="true">{icon}</span>
        {change && (
          <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            {change}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  );
}
