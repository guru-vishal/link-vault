import { ArrowUpRight } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, description }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {value ?? 0}
        </h2>

        <ArrowUpRight size={18} className="mb-1 text-emerald-500" />
      </div>

      <p className="mt-2 text-xs text-slate-500">{description}</p>
    </div>
  );
};

export default StatCard;