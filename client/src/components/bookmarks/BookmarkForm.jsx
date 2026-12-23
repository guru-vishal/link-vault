import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  title: "",
  url: "",
  description: "",
  collection: "",
  tags: [],
};

const BookmarkForm = ({
  bookmark,
  collections = [],
  tags = [],
  onSubmit,
  onClose,
}) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (bookmark) {
      setForm({
        title: bookmark.title || "",
        url: bookmark.url || "",
        description: bookmark.description || "",
        collection: bookmark.collection?._id || bookmark.collection || "",
        tags: (bookmark.tags || []).map((tag) =>
          typeof tag === "string" ? tag : tag._id
        ),
      });
    } else {
      setForm(initialForm);
    }
  }, [bookmark]);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleTagChange = (tagId) => {
    setForm((previous) => ({
      ...previous,
      tags: previous.tags.includes(tagId)
        ? previous.tags.filter((id) => id !== tagId)
        : [...previous.tags, tagId],
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.url.trim()) {
      setError("Please enter a bookmark URL.");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        title: form.title.trim(),
        url: form.url.trim(),
        description: form.description.trim(),
        collection: form.collection || null,
        tags: form.tags,
      });

      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save bookmark. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="lv-card-enter my-auto w-full max-w-xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            {bookmark ? "Edit Bookmark" : "Add Bookmark"}
          </h2>

          <button onClick={onClose} aria-label="Close form">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Website URL *
            </label>

            <input
              name="url"
              type="url"
              value={form.url}
              onChange={handleChange}
              placeholder="https://example.com"
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Title
            </label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Give your bookmark a title"
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="What is this resource about?"
              rows={3}
              className="w-full resize-none rounded-lg border p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Collection
            </label>

            <select
              name="collection"
              value={form.collection}
              onChange={handleChange}
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
            >
              <option value="">No collection</option>

              {collections.map((collection) => (
                <option key={collection._id} value={collection._id}>
                  {collection.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Tags
            </label>

            {tags.length === 0 ? (
              <p className="text-sm text-slate-400">
                No tags available. Create tags from the Tags section.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                  const selected = form.tags.includes(tag._id);

                  return (
                    <button
                      key={tag._id}
                      type="button"
                      onClick={() => handleTagChange(tag._id)}
                      className={`rounded-full border px-3 py-1 text-sm transition ${
                        selected
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-300 text-slate-600 hover:border-indigo-400"
                      }`}
                    >
                      {tag.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-5 py-2 text-sm font-medium hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60"
            >
              {loading
                ? "Saving..."
                : bookmark
                  ? "Save Changes"
                  : "Add Bookmark"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookmarkForm;