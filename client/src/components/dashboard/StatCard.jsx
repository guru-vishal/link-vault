import { ArrowUpRight } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, description }) => {
  return (
    <div className="lv-card-lift lv-fade-up group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-2.5 text-indigo-600 ring-1 ring-indigo-100/80 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {value ?? 0}
        </h2>

        <ArrowUpRight
          size={18}
          className="mb-1 text-emerald-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>

      <p className="mt-2 text-xs text-slate-500">{description}</p>
    </div>
  );
};

export default StatCard;