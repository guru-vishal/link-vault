import {
  Star,
  Archive,
  ArchiveRestore,
  Pencil,
  Trash2,
  ExternalLink,
} from "lucide-react";

const BookmarkCard = ({
  bookmark,
  onEdit,
  onDelete,
  onFavorite,
  onArchive,
  onStatusChange,
}) => {
  const domain =
    bookmark.domain ||
    (() => {
      try {
        return new URL(bookmark.url).hostname;
      } catch {
        return bookmark.url;
      }
    })();

  return (
    <article className="lv-card-lift lv-fade-up group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-800">
            {bookmark.title || domain}
          </h3>

          <p className="mt-1 truncate text-xs text-slate-400">
            {domain}
          </p>
        </div>

        <button
          onClick={() => onFavorite(bookmark._id)}
          title={bookmark.isFavorite ? "Remove favorite" : "Add favorite"}
          aria-label="Toggle favorite"
          className="shrink-0 rounded-lg p-1 transition duration-200 hover:scale-125 hover:bg-amber-50 active:scale-95"
        >
          <Star
            size={20}
            className={
              bookmark.isFavorite
                ? "fill-amber-400 text-amber-400"
                : "text-slate-400"
            }
          />
        </button>
      </div>

      <p className="mb-4 line-clamp-2 min-h-10 text-sm text-slate-600">
        {bookmark.description || "No description available."}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {bookmark.collection?.name && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600">
            {bookmark.collection.name}
          </span>
        )}

        {(bookmark.tags || []).map((tag) => (
          <span
            key={tag._id}
            className="rounded-full px-3 py-1 text-xs"
            style={{
              backgroundColor: `${tag.color || "#64748b"}20`,
              color: tag.color || "#64748b",
            }}
          >
            {tag.name}
          </span>
        ))}
      </div>

      <div className="mb-4">
        <select
          value={bookmark.readingStatus}
          onChange={(event) =>
            onStatusChange(bookmark._id, event.target.value)
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
          aria-label="Reading status"
        >
          <option value="Unread">Unread</option>
          <option value="Reading">Reading</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3.5">
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          Visit <ExternalLink size={15} />
        </a>

        <div className="flex items-center gap-3 text-slate-500">
          <button
            onClick={() => onEdit(bookmark)}
            title="Edit bookmark"
            aria-label="Edit bookmark"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onArchive(bookmark._id)}
            title={bookmark.isArchived ? "Restore bookmark" : "Archive bookmark"}
            aria-label="Toggle archive"
          >
            {bookmark.isArchived ? (
              <ArchiveRestore size={17} />
            ) : (
              <Archive size={17} />
            )}
          </button>

          <button
            onClick={() => onDelete(bookmark._id)}
            title="Delete bookmark"
            aria-label="Delete bookmark"
            className="hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default BookmarkCard;