import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-react";

const ToastContext = createContext(null);

const MAX_TOASTS = 5;

const VARIANT_STYLES = {
  success: {
    icon: CheckCircle2,
    iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    bar: "bg-emerald-500",
    border: "border-emerald-200/80",
    role: "status",
  },
  error: {
    icon: XCircle,
    iconBg: "bg-red-50 text-red-600 ring-red-100",
    bar: "bg-red-500",
    border: "border-red-200/80",
    role: "alert",
  },
  warning: {
    icon: AlertTriangle,
    iconBg: "bg-amber-50 text-amber-600 ring-amber-100",
    bar: "bg-amber-500",
    border: "border-amber-200/80",
    role: "alert",
  },
  info: {
    icon: Info,
    iconBg: "bg-indigo-50 text-indigo-600 ring-indigo-100",
    bar: "bg-indigo-500",
    border: "border-indigo-200/80",
    role: "status",
  },
};

const noop = () => {};
const fallbackToast = {
  success: noop,
  error: noop,
  warning: noop,
  info: noop,
  dismiss: noop,
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());
  const counterRef = useRef(0);

  const dismiss = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    (type, message, options = {}) => {
      if (!message) return;

      const id = ++counterRef.current;
      const duration = options.duration ?? (type === "error" ? 5000 : 3800);

      setToasts((prev) => {
        const next = [
          ...prev,
          { id, type, message, title: options.title, duration },
        ];
        return next.slice(-MAX_TOASTS);
      });

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const toast = useMemo(
    () => ({
      success: (message, options) => push("success", message, options),
      error: (message, options) => push("error", message, options),
      warning: (message, options) => push("warning", message, options),
      info: (message, options) => push("info", message, options),
      dismiss,
    }),
    [push, dismiss]
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}

      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:right-5 sm:top-5"
      >
        {toasts.map((item) => {
          const config = VARIANT_STYLES[item.type] || VARIANT_STYLES.info;
          const Icon = config.icon;

          return (
            <div
              key={item.id}
              role={config.role}
              className={`lv-toast-in lv-toast-card pointer-events-auto relative overflow-hidden rounded-2xl border bg-white/95 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.2)] backdrop-blur-xl ${config.border}`}
            >
              <div className="flex items-start gap-3 px-4 py-3.5">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ring-1 ${config.iconBg}`}
                >
                  <Icon size={17} strokeWidth={2.2} />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  {item.title && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {item.title}
                    </p>
                  )}
                  <p className="text-sm font-medium leading-snug text-slate-800">
                    {item.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  aria-label="Dismiss notification"
                  className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={15} />
                </button>
              </div>

              {item.duration > 0 && (
                <div
                  className={`lv-toast-progress h-0.5 w-full ${config.bar}`}
                  style={{ animationDuration: `${item.duration}ms` }}
                />
              )}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  return context || fallbackToast;
};
