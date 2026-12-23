import { Link } from "react-router-dom";
import {
  Folder,
  Pencil,
  Trash2,
  Globe,
  Lock,
  Copy,
  ExternalLink,
} from "lucide-react";

const CollectionCard = ({
  collection,
  onEdit,
  onDelete,
  onVisibilityChange,
  onCopyLink,
}) => {
  const isPublic = collection.visibility === "public";

  const bookmarkCount =
    collection.bookmarkCount ?? collection.bookmarksCount ?? 0;

  return (
    <article className="lv-card-lift lv-fade-up group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-600 ring-1 ring-indigo-100/80 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <Folder size={23} />
        </div>

        <span
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
            isPublic
              ? "bg-green-50 text-green-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {isPublic ? <Globe size={13} /> : <Lock size={13} />}
          {isPublic ? "Public" : "Private"}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-slate-800">
        {collection.name}
      </h3>

      <p className="mt-2 min-h-10 text-sm text-slate-500">
        {collection.description || "No description provided."}
      </p>

      <p className="mt-4 text-sm text-slate-500">
        {bookmarkCount} bookmark(s)
      </p>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="mb-4">
          <label className="mb-2 block text-xs font-medium text-slate-500">
            Collection visibility
          </label>

          <select
            value={collection.visibility}
            onChange={(event) =>
              onVisibilityChange(collection._id, event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="private">Private</option>
            <option value="public">Public</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          {isPublic && collection.shareId ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => onCopyLink(collection.shareId)}
                className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                <Copy size={15} />
                Copy link
              </button>

              <Link
                to={`/shared-collections/${encodeURIComponent(collection.shareId)}`}
                className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-indigo-600"
              >
                Open
                <ExternalLink size={14} />
              </Link>
            </div>
          ) : (
            <span className="text-xs text-slate-400">
              Only you can access this collection.
            </span>
          )}

          <div className="flex items-center gap-3 text-slate-500">
            <button
              onClick={() => onEdit(collection)}
              title="Edit collection"
              aria-label="Edit collection"
            >
              <Pencil size={17} />
            </button>

            <button
              onClick={() => onDelete(collection._id)}
              title="Delete collection"
              aria-label="Delete collection"
              className="hover:text-red-600"
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CollectionCard;