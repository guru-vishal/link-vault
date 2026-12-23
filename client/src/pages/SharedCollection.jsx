import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { ExternalLink, Folder } from "lucide-react";

const SharedCollection = () => {
  const { shareId } = useParams();

  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCollection = async () => {
      try {
        const response = await api.get(`/public/collections/${shareId}`);

        const data = response.data.data;
        setCollection(data.collection ?? null);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "This collection is unavailable or private.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCollection();
  }, [shareId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (error || !collection) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-800">
            Collection unavailable
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {error || "This collection does not exist."}
          </p>
        </div>
      </div>
    );
  }

  const bookmarks = collection.bookmarks || [];

  return (
    <div className="lv-auth-bg min-h-screen px-4 py-12 sm:px-8">
      <div
        className="lv-blob -left-24 -top-24 h-96 w-96 bg-indigo-400/40"
        aria-hidden="true"
      />
      <div
        className="lv-blob lv-blob-slow -bottom-24 -right-24 h-96 w-96 bg-sky-300/40"
        style={{ animationDelay: "-7s" }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="lv-card-enter mb-8 overflow-hidden rounded-3xl border border-white/85 bg-white/90 shadow-xl shadow-indigo-500/10 backdrop-blur-xl">
          <div className="lv-gradient-flow h-1.5 w-full" />
          <div className="p-8">
            <div className="mb-3 flex items-center gap-3 text-indigo-600">
              <div className="rounded-xl bg-indigo-50 p-2">
                <Folder size={24} />
              </div>
              <span className="text-sm font-semibold">Shared Collection</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {collection.name}
            </h1>

            <p className="mt-3 text-slate-500">
              {collection.description || "Explore this collection of resources."}
            </p>
          </div>
        </div>

        {bookmarks.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center text-slate-500">
            This collection has no bookmarks yet.
          </div>
        ) : (
          <div className="lv-stagger grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {bookmarks.map((bookmark) => (
              <article
                key={bookmark._id}
                className="lv-card-lift lv-fade-up rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-sm backdrop-blur-xs"
              >
                <h2 className="font-semibold text-slate-800">
                  {bookmark.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-sm text-slate-500">
                  {bookmark.description || "No description available."}
                </p>

                <a
                  href={bookmark.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  Visit resource
                  <ExternalLink size={15} />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SharedCollection;
