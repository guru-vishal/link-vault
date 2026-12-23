import { Search, X } from "lucide-react";

const BookmarkFilters = ({
  filters,
  setFilters,
  collections,
  tags,
}) => {
  const updateFilter = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      collection: "",
      tag: "",
      readingStatus: "",
      isFavorite: "",
      isArchived: false,
      sortBy: "createdAt",
      order: "desc",
    });
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="relative">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={filters.search}
          onChange={(event) => updateFilter("search", event.target.value)}
          placeholder="Search bookmarks..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={filters.collection}
          onChange={(event) => updateFilter("collection", event.target.value)}
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
        >
          <option value="">All collections</option>
          {collections.map((collection) => (
            <option key={collection._id} value={collection._id}>
              {collection.name}
            </option>
          ))}
        </select>

        <select
          value={filters.tag}
          onChange={(event) => updateFilter("tag", event.target.value)}
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
        >
          <option value="">All tags</option>
          {tags.map((tag) => (
            <option key={tag._id} value={tag._id}>
              {tag.name}
            </option>
          ))}
        </select>

        <select
          value={filters.readingStatus}
          onChange={(event) =>
            updateFilter("readingStatus", event.target.value)
          }
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
        >
          <option value="">All reading statuses</option>
          <option value="Unread">Unread</option>
          <option value="Reading">Reading</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={filters.isFavorite}
          onChange={(event) => updateFilter("isFavorite", event.target.value)}
          className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
        >
          <option value="">All bookmarks</option>
          <option value="true">Favorites</option>
          <option value="false">Not favorites</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={filters.isArchived}
            onChange={(event) =>
              updateFilter("isArchived", event.target.checked)
            }
            className="h-4 w-4 accent-indigo-600"
          />
          Show archived bookmarks
        </label>

        <div className="flex items-center gap-2">
          <select
            value={`${filters.sortBy}:${filters.order}`}
            onChange={(event) => {
              const [sortBy, order] = event.target.value.split(":");
              setFilters((previous) => ({
                ...previous,
                sortBy,
                order,
              }));
            }}
            className="rounded-lg border p-2 text-sm"
          >
            <option value="createdAt:desc">Newest first</option>
            <option value="createdAt:asc">Oldest first</option>
            <option value="title:asc">Title A–Z</option>
            <option value="title:desc">Title Z–A</option>
          </select>

          <button
            onClick={clearFilters}
            className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100"
          >
            <X size={15} />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookmarkFilters;