import { Hash, Pencil, Trash2, Bookmark } from "lucide-react";

const TagCard = ({ tag, onEdit, onDelete, onViewBookmarks }) => {
  const count = tag.bookmarkCount ?? 0;
  const color = tag.color || "#64748b";

  return (
    <article className="lv-card-lift lv-fade-up group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 group-hover:-rotate-3"
          style={{
            color,
            backgroundColor: `${color}20`,
          }}
        >
          <Hash size={23} />
        </div>

        <span
          className="h-5 w-5 rounded-full border border-slate-200"
          style={{ backgroundColor: color }}
          title={color}
        />
      </div>

      <h3 className="text-lg font-semibold text-slate-800">
        {tag.name}
      </h3>

      <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
        <Bookmark size={15} />
        {count} bookmark(s)
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <button
          onClick={() => onViewBookmarks(tag)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          View bookmarks
        </button>

        <div className="flex items-center gap-3 text-slate-500">
          <button
            onClick={() => onEdit(tag)}
            title="Edit tag"
            aria-label="Edit tag"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(tag._id)}
            title="Delete tag"
            aria-label="Delete tag"
            className="hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default TagCard;