import { useEffect } from "react";
import { AlertTriangle, Info, Loader2, Trash2, X } from "lucide-react";

const VARIANT_CONFIG = {
  danger: {
    icon: Trash2,
    iconBg: "bg-red-50 text-red-600 ring-red-100",
    topBar: "from-red-500 via-rose-500 to-orange-400",
    confirmBtn:
      "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/25 hover:from-red-500 hover:to-rose-500 hover:shadow-lg hover:shadow-red-500/30 focus-visible:ring-red-500/30",
  },
  warning: {
    icon: AlertTriangle,
    iconBg: "bg-amber-50 text-amber-600 ring-amber-100",
    topBar: "from-amber-400 via-orange-400 to-amber-500",
    confirmBtn:
      "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25 hover:from-amber-400 hover:to-orange-400 focus-visible:ring-amber-500/30",
  },
  primary: {
    icon: Info,
    iconBg: "bg-indigo-50 text-indigo-600 ring-indigo-100",
    topBar: "from-indigo-500 via-violet-500 to-sky-500",
    confirmBtn:
      "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 hover:from-indigo-500 hover:to-violet-500 focus-visible:ring-indigo-500/30",
  },
};

const ConfirmModal = ({
  open,
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
  loading = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !loading) {
        onCancel?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.danger;
  const Icon = config.icon;

  return (
    <div
      className="lv-backdrop-in fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      onClick={() => {
        if (!loading) onCancel?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        aria-describedby="confirm-modal-message"
        onClick={(event) => event.stopPropagation()}
        className="lv-modal-pop w-full max-w-md overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_28px_70px_-20px_rgba(15,23,42,0.35)]"
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${config.topBar}`} />

        <div className="p-6">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${config.iconBg}`}
            >
              <Icon size={21} strokeWidth={2.1} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h2
                  id="confirm-modal-title"
                  className="text-lg font-bold tracking-tight text-slate-900"
                >
                  {title}
                </h2>

                <button
                  type="button"
                  onClick={onCancel}
                  disabled={loading}
                  aria-label="Close confirmation dialog"
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </div>

              <p
                id="confirm-modal-message"
                className="mt-2 text-sm leading-relaxed text-slate-600"
              >
                {message}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-200 disabled:opacity-50"
            >
              {cancelLabel}
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className={`lv-btn-shine inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 disabled:translate-y-0 disabled:opacity-60 ${config.confirmBtn}`}
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Please wait..." : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
