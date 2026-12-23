import { useCallback, useEffect, useState } from "react";

import {
  Bookmark,
  Folder,
  Tags,
  Heart,
  Archive,
  RefreshCw,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import ReadingStatusChart from "../components/dashboard/ReadingStatusChart";
import ActivityChart from "../components/dashboard/ActivityChart";
import TopTags from "../components/dashboard/TopTags";
import TopCollections from "../components/dashboard/TopCollections";

import {
  getDashboardOverview,
  getReadingStatus,
  getBookmarkActivity,
  getTopTags,
  getTopCollections,
} from "../services/dashboardService";

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [readingStatus, setReadingStatus] = useState([]);
  const [activity, setActivity] = useState([]);
  const [tags, setTags] = useState([]);
  const [collections, setCollections] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [
        overviewData,
        readingData,
        activityData,
        tagData,
        collectionData,
      ] = await Promise.all([
        getDashboardOverview(),
        getReadingStatus(),
        getBookmarkActivity(30),
        getTopTags(5),
        getTopCollections(5),
      ]);

      setOverview(overviewData);
      setReadingStatus(readingData);
      setActivity(activityData);
      setTags(tagData);
      setCollections(collectionData);
    } catch (err) {
      console.error("Dashboard loading failed:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 text-sm text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mt-12 max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center">
        <p className="font-semibold text-red-600">{error}</p>

        <button
          onClick={fetchDashboard}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  const statistics = overview || {};

  const statCards = [
    {
      title: "Total Bookmarks",
      value: statistics.totalBookmarks,
      icon: Bookmark,
      description: "All saved resources",
    },
    {
      title: "Collections",
      value: statistics.totalCollections,
      icon: Folder,
      description: "Your organized folders",
    },
    {
      title: "Tags",
      value: statistics.totalTags,
      icon: Tags,
      description: "Your available labels",
    },
    {
      title: "Favorites",
      value: statistics.favoriteBookmarks,
      icon: Heart,
      description: "Your favorite bookmarks",
    },
  ];

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your personal knowledge vault at a glance.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/40 hover:text-indigo-700"
          >
            <RefreshCw size={16} className="transition-transform duration-500 group-hover:rotate-180" />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <section className="lv-stagger grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </section>

        {/* Secondary statistic */}
        <div className="lv-fade-up mt-5" style={{ "--lv-delay": "220ms" }}>
          <div className="lv-card-lift flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600 ring-1 ring-amber-100">
              <Archive size={21} />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500">
                Archived Bookmarks
              </p>

              <p className="text-2xl font-bold tracking-tight text-slate-900">
                {statistics.archivedBookmarks ?? 0}
              </p>
            </div>
          </div>
        </div>

        {/* Charts */}
        <section className="lv-fade-up mt-8 grid gap-6 lg:grid-cols-2" style={{ "--lv-delay": "300ms" }}>
          <ReadingStatusChart data={readingStatus} />
          <ActivityChart data={activity} />
        </section>

        {/* Top lists */}
        <section className="lv-fade-up mt-8 grid gap-6 lg:grid-cols-2" style={{ "--lv-delay": "380ms" }}>
          <TopTags tags={tags} />
          <TopCollections collections={collections} />
        </section>
      </div>
    </main>
  );
};

export default Dashboard;