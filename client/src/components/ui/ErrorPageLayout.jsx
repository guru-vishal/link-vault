import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Vault } from "lucide-react";

const THEMES = {
  indigo: {
    blobA: "bg-indigo-400/45",
    blobB: "bg-sky-300/45",
    blobC: "bg-violet-300/35",
    codeGrad: "from-indigo-600 via-violet-500 to-sky-500",
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
    iconBox:
      "from-indigo-600 via-violet-600 to-sky-500 shadow-indigo-500/35",
    ring: "border-indigo-400/50",
    topBar: "from-indigo-500 via-violet-500 to-sky-500",
    primaryBtn:
      "from-indigo-600 via-violet-600 to-sky-600 shadow-indigo-500/30 hover:shadow-violet-500/35",
  },
  rose: {
    blobA: "bg-rose-400/40",
    blobB: "bg-amber-300/45",
    blobC: "bg-orange-300/30",
    codeGrad: "from-rose-600 via-red-500 to-amber-500",
    badge: "bg-rose-50 text-rose-700 ring-rose-200/80",
    iconBox: "from-rose-600 via-red-500 to-amber-500 shadow-rose-500/35",
    ring: "border-rose-400/50",
    topBar: "from-rose-500 via-red-500 to-amber-400",
    primaryBtn:
      "from-rose-600 via-red-500 to-amber-500 shadow-rose-500/30 hover:shadow-amber-500/35",
  },
  violet: {
    blobA: "bg-violet-400/45",
    blobB: "bg-fuchsia-300/45",
    blobC: "bg-indigo-300/35",
    codeGrad: "from-violet-600 via-fuchsia-500 to-indigo-500",
    badge: "bg-violet-50 text-violet-700 ring-violet-200/80",
    iconBox:
      "from-violet-600 via-fuchsia-600 to-indigo-500 shadow-violet-500/35",
    ring: "border-violet-400/50",
    topBar: "from-violet-500 via-fuchsia-500 to-indigo-500",
    primaryBtn:
      "from-violet-600 via-fuchsia-600 to-indigo-600 shadow-violet-500/30 hover:shadow-fuchsia-500/35",
  },
  amber: {
    blobA: "bg-amber-400/40",
    blobB: "bg-orange-300/45",
    blobC: "bg-rose-300/30",
    codeGrad: "from-amber-600 via-orange-500 to-rose-500",
    badge: "bg-amber-50 text-amber-800 ring-amber-200/80",
    iconBox: "from-amber-500 via-orange-500 to-rose-500 shadow-amber-500/35",
    ring: "border-amber-400/50",
    topBar: "from-amber-400 via-orange-500 to-rose-500",
    primaryBtn:
      "from-amber-500 via-orange-500 to-rose-500 shadow-amber-500/30 hover:shadow-orange-500/35",
  },
  cyan: {
    blobA: "bg-cyan-400/40",
    blobB: "bg-sky-300/45",
    blobC: "bg-teal-300/35",
    codeGrad: "from-cyan-600 via-sky-500 to-indigo-500",
    badge: "bg-cyan-50 text-cyan-800 ring-cyan-200/80",
    iconBox: "from-cyan-500 via-sky-500 to-indigo-500 shadow-cyan-500/35",
    ring: "border-cyan-400/50",
    topBar: "from-cyan-400 via-sky-500 to-indigo-500",
    primaryBtn:
      "from-cyan-600 via-sky-600 to-indigo-600 shadow-cyan-500/30 hover:shadow-sky-500/35",
  },
  slate: {
    blobA: "bg-slate-400/35",
    blobB: "bg-sky-300/35",
    blobC: "bg-indigo-300/30",
    codeGrad: "from-slate-700 via-slate-500 to-sky-600",
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
    iconBox: "from-slate-700 via-slate-600 to-sky-600 shadow-slate-500/30",
    ring: "border-slate-400/45",
    topBar: "from-slate-600 via-sky-500 to-indigo-500",
    primaryBtn:
      "from-slate-800 via-slate-700 to-sky-700 shadow-slate-500/25 hover:shadow-sky-500/30",
  },
};

const ErrorPageLayout = ({
  code,
  badgeLabel,
  title,
  description,
  icon: Icon,
  iconClassName = "lv-logo-float",
  theme = "indigo",
  floatingPills = [],
  primaryAction,
  secondaryAction,
  quickLinks = [],
}) => {
  const navigate = useNavigate();
  const styles = THEMES[theme] || THEMES.indigo;

  return (
    <div className="lv-auth-bg flex min-h-screen w-full flex-col px-4 py-8 sm:px-6 lg:px-10">
      {/* Drifting aurora orbs */}
      <div
        className={`lv-blob -left-24 -top-24 h-96 w-96 ${styles.blobA}`}
        aria-hidden="true"
      />
      <div
        className={`lv-blob lv-blob-slow -bottom-24 -right-24 h-96 w-96 ${styles.blobB}`}
        style={{ animationDelay: "-6s" }}
        aria-hidden="true"
      />
      <div
        className={`lv-blob left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 ${styles.blobC}`}
        style={{ animationDelay: "-11s" }}
        aria-hidden="true"
      />

      {/* Twinkling sparkles */}
      <span
        className="lv-sparkle left-[16%] top-[24%] h-2 w-2 bg-indigo-400"
        style={{ animationDelay: "0s" }}
        aria-hidden="true"
      />
      <span
        className="lv-sparkle right-[18%] top-[28%] h-2.5 w-2.5 bg-fuchsia-400"
        style={{ animationDelay: "1.2s" }}
        aria-hidden="true"
      />
      <span
        className="lv-sparkle bottom-[22%] left-[22%] h-2 w-2 bg-sky-400"
        style={{ animationDelay: "2s" }}
        aria-hidden="true"
      />

      {/* Decorative floating theme pills */}
      {floatingPills.map((pill, index) => {
        const PillIcon = pill.icon;
        return (
          <div
            key={pill.label}
            className={`lv-float-pill pointer-events-none fixed hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-lg backdrop-blur-md xl:flex ${pill.position}`}
            style={{
              "--lv-rot": pill.rotate || "0deg",
              animationDelay: `${index * -1.4}s`,
            }}
            aria-hidden="true"
          >
            {PillIcon && <PillIcon size={14} className={pill.iconColor} />}
            {pill.label}
          </div>
        );
      })}

      {/* Top Brand Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2.5 rounded-xl px-2 py-1 transition hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-md shadow-indigo-500/30">
            <Vault size={19} strokeWidth={2.2} />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            LinkVault
          </span>
        </Link>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/75 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs backdrop-blur-md transition hover:bg-white hover:text-slate-900"
        >
          <ArrowLeft size={15} />
          Go Back
        </button>
      </header>

      {/* Main Centered Showcase */}
      <main className="relative z-10 flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-xl">
          <div className="lv-card-enter overflow-hidden rounded-3xl border border-white/90 bg-white/85 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.22),0_10px_28px_-14px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
            <div
              className={`h-1.5 w-full bg-gradient-to-r ${styles.topBar}`}
            />

            <div className="p-8 text-center sm:p-12">
              {/* Giant status code + floating animated emblem */}
              <div className="relative mx-auto mb-6 flex items-center justify-center py-2">
                <span
                  aria-hidden="true"
                  className={`select-none font-display text-[96px] font-extrabold leading-none tracking-tighter bg-gradient-to-br ${styles.codeGrad} bg-clip-text text-transparent opacity-18 sm:text-[132px]`}
                >
                  {code}
                </span>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex items-center justify-center">
                    <span
                      className={`lv-radar-ring absolute h-20 w-20 rounded-3xl border-2 ${styles.ring}`}
                      aria-hidden="true"
                    />
                    <div
                      className={`${iconClassName} flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br text-white shadow-xl ring-4 ring-white/85 ${styles.iconBox}`}
                    >
                      <Icon size={38} strokeWidth={2} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Badge pill */}
              <div
                className="lv-fade-up mb-4 flex justify-center"
                style={{ "--lv-delay": "80ms" }}
              >
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ring-1 ${styles.badge}`}
                >
                  {badgeLabel}
                </span>
              </div>

              {/* Heading */}
              <h1
                className="lv-fade-up text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
                style={{ "--lv-delay": "140ms" }}
              >
                {title}
              </h1>

              {/* Copy */}
              <p
                className="lv-fade-up mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base"
                style={{ "--lv-delay": "200ms" }}
              >
                {description}
              </p>

              {/* CTA Actions */}
              <div
                className="lv-fade-up mt-8 flex flex-wrap items-center justify-center gap-3"
                style={{ "--lv-delay": "260ms" }}
              >
                {primaryAction &&
                  (primaryAction.onClick ? (
                    <button
                      type="button"
                      onClick={primaryAction.onClick}
                      className={`lv-btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 ${styles.primaryBtn}`}
                    >
                      {primaryAction.icon && <primaryAction.icon size={17} />}
                      {primaryAction.label}
                    </button>
                  ) : (
                    <Link
                      to={primaryAction.to}
                      className={`lv-btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 ${styles.primaryBtn}`}
                    >
                      {primaryAction.icon && <primaryAction.icon size={17} />}
                      {primaryAction.label}
                    </Link>
                  ))}

                {secondaryAction &&
                  (secondaryAction.onClick ? (
                    <button
                      type="button"
                      onClick={secondaryAction.onClick}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
                    >
                      {secondaryAction.icon && (
                        <secondaryAction.icon size={17} />
                      )}
                      {secondaryAction.label}
                    </button>
                  ) : (
                    <Link
                      to={secondaryAction.to}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
                    >
                      {secondaryAction.icon && (
                        <secondaryAction.icon size={17} />
                      )}
                      {secondaryAction.label}
                    </Link>
                  ))}
              </div>

              {/* Quick navigation links */}
              {quickLinks.length > 0 && (
                <div
                  className="lv-fade-up mt-8 border-t border-slate-100 pt-6"
                  style={{ "--lv-delay": "320ms" }}
                >
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Quick destinations
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {quickLinks.map((item) => {
                      const LinkIcon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/80 px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          {LinkIcon && <LinkIcon size={13} />}
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ErrorPageLayout;
