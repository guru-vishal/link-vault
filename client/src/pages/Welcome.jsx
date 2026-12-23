import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  BarChart3,
  Folder,
  Globe,
  Lock,
  Sparkles,
  Tags,
  Vault,
} from "lucide-react";

const features = [
  {
    icon: Bookmark,
    title: "Smart Bookmarks",
    description:
      "Save links with reading status, favorites, archive controls, and lightning-fast search & filters.",
    accent: "from-indigo-50 to-violet-50 text-indigo-600 ring-indigo-100",
  },
  {
    icon: Folder,
    title: "Curated Collections",
    description:
      "Group related resources into clean folders and switch any collection between private and public.",
    accent: "from-violet-50 to-fuchsia-50 text-violet-600 ring-violet-100",
  },
  {
    icon: Tags,
    title: "Color-Coded Tags",
    description:
      "Label across collections with custom color tags so you can slice and rediscover links effortlessly.",
    accent: "from-sky-50 to-cyan-50 text-sky-600 ring-sky-100",
  },
  {
    icon: BarChart3,
    title: "Insightful Dashboard",
    description:
      "Track reading progress, bookmarking activity, and your most-used collections & tags at a glance.",
    accent: "from-emerald-50 to-teal-50 text-emerald-600 ring-emerald-100",
  },
];

const Welcome = () => {
  return (
    <div className="lv-auth-bg min-h-screen">
      <div
        className="lv-blob -left-28 -top-24 h-96 w-96 bg-indigo-400/45"
        aria-hidden="true"
      />
      <div
        className="lv-blob lv-blob-slow -bottom-24 -right-24 h-96 w-96 bg-fuchsia-300/40"
        style={{ animationDelay: "-7s" }}
        aria-hidden="true"
      />
      <div
        className="lv-blob left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 bg-sky-300/35"
        style={{ animationDelay: "-12s" }}
        aria-hidden="true"
      />

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-20 border-b border-white/75 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/welcome" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-md shadow-indigo-500/30">
              <Vault size={19} strokeWidth={2.2} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              LinkVault
            </span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/shared"
              className="hidden rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700 sm:inline-flex"
            >
              Shared Collections
            </Link>
            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="lv-btn-shine rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="lv-fade-up mb-6 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs backdrop-blur-md">
              <Sparkles size={13} className="text-fuchsia-500" />
              Your calm, curated corner of the internet
            </span>
          </div>

          <h1
            className="lv-fade-up text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.1]"
            style={{ "--lv-delay": "70ms" }}
          >
            Save every great link inside{" "}
            <span className="lv-shimmer-text">LinkVault</span>
          </h1>

          <p
            className="lv-fade-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            style={{ "--lv-delay": "140ms" }}
          >
            Organize bookmarks, track what you&apos;re reading, group ideas into
            collections, and share public vaults with anyone — all in one fast,
            distraction-free workspace.
          </p>

          <div
            className="lv-fade-up mt-9 flex flex-wrap items-center justify-center gap-3.5"
            style={{ "--lv-delay": "220ms" }}
          >
            <Link
              to="/register"
              className="lv-btn-shine group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/35"
            >
              Create Free Account
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/shared"
              className="inline-flex items-center gap-2 rounded-xl border border-white/90 bg-white/85 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
            >
              <Globe size={16} className="text-indigo-500" />
              Explore Shared Collections
            </Link>
          </div>

          <div
            className="lv-fade-up mt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-500"
            style={{ "--lv-delay": "280ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Lock size={13} className="text-indigo-500" />
              Private by default
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe size={13} className="text-sky-500" />
              One-click public sharing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={13} className="text-fuchsia-500" />
              Built for speed
            </span>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="lv-stagger mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description, accent }) => (
            <div
              key={title}
              className="lv-card-lift lv-fade-up rounded-2xl border border-white/85 bg-white/85 p-6 shadow-sm backdrop-blur-xl"
            >
              <div
                className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ${accent}`}
              >
                <Icon size={21} />
              </div>
              <h2 className="text-base font-bold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Welcome;
