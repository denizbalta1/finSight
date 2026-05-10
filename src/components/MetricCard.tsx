import type { ReactNode } from "react";

type MetricCardProps = {
  title: string;
  value: ReactNode;
  description: string;
};

function MetricCard({ title, value, description }: MetricCardProps) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

export default MetricCard;
