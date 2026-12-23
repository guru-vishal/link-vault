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
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-3 flex items-center gap-3 text-indigo-600">
            <Folder size={28} />
            <span className="text-sm font-semibold">Shared Collection</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-800">
            {collection.name}
          </h1>

          <p className="mt-3 text-slate-500">
            {collection.description || "Explore this collection of resources."}
          </p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center text-slate-500">
            This collection has no bookmarks yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {bookmarks.map((bookmark) => (
              <article
                key={bookmark._id}
                className="rounded-xl border bg-white p-5 shadow-sm"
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
