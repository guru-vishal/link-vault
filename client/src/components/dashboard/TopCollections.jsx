import { Folder } from "lucide-react";

const TopCollections = ({ collections = [] }) => {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Folder size={19} className="text-indigo-600" />
        <h3 className="text-lg font-semibold text-slate-900">
          Most Used Collections
        </h3>
      </div>

      {collections.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          No collections used yet
        </p>
      ) : (
        <div className="space-y-4">
          {collections.map((collection) => (
            <div
              key={collection._id}
              className="flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-700">
                  {collection.name}
                </p>

                <p className="text-xs capitalize text-slate-400">
                  {collection.visibility}
                </p>
              </div>

              <span className="shrink-0 text-sm text-slate-500">
                {collection.bookmarkCount} bookmarks
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopCollections;