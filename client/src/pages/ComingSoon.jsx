import { Construction } from "lucide-react";

const ComingSoon = ({ title }) => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <Construction size={48} className="mb-4 text-indigo-500" />

      <h1 className="text-2xl font-bold text-slate-800">
        {title}
      </h1>

      <p className="mt-2 max-w-md text-slate-500">
        This module is under development. It will be available in an upcoming
        LinkVault release.
      </p>
    </div>
  );
};

export default ComingSoon;