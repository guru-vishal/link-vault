import { Tag } from "lucide-react";

const TopTags = ({ tags = [] }) => {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Tag size={19} className="text-indigo-600" />
        <h3 className="text-lg font-semibold text-slate-900">
          Most Used Tags
        </h3>
      </div>

      {tags.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          No tags used yet
        </p>
      ) : (
        <div className="space-y-4">
          {tags.map((tag) => (
            <div
              key={tag._id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: tag.color }}
                />

                <span className="truncate text-sm font-medium text-slate-700">
                  {tag.name}
                </span>
              </div>

              <span className="shrink-0 text-sm text-slate-500">
                {tag.bookmarkCount} bookmarks
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopTags;