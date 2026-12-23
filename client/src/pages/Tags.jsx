import { useCallback, useEffect, useState } from "react";
import { Plus, Hash, Search, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  getTags,
  createTag,
  updateTag,
  deleteTag,
} from "../services/tagService";

import TagCard from "../components/tags/TagCard";
import TagForm from "../components/tags/TagForm";

const Tags = () => {
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingTag, setEditingTag] = useState(null);

  const navigate = useNavigate();

  const loadTags = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getTags();
      setTags(result.tags || result || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tags."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTags();
  }, [loadTags]);

  const handleSave = async (formData) => {
    if (editingTag) {
      await updateTag(editingTag._id, formData);
    } else {
      await createTag(formData);
    }

    setEditingTag(null);
    await loadTags();
  };

  const handleEdit = (tag) => {
    setEditingTag(tag);
    setFormOpen(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this tag? It will also be removed from associated bookmarks."
    );

    if (!confirmed) return;

    try {
      await deleteTag(id);
      await loadTags();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete tag."
      );
    }
  };

  const handleViewBookmarks = (tag) => {
    navigate(`/bookmarks?tag=${encodeURIComponent(tag._id)}`);
  };

  const filteredTags = tags.filter((tag) =>
    tag.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const openCreateForm = () => {
    setEditingTag(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingTag(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              My Tags
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Categorize and discover your saved resources.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadTags}
              className="rounded-lg border bg-white p-3 text-slate-600 hover:bg-slate-100"
              title="Refresh tags"
            >
              <RefreshCw size={18} />
            </button>

            <button
              onClick={openCreateForm}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus size={18} />
              New Tag
            </button>
          </div>
        </div>

        <div className="relative mb-6 max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tags..."
            className="w-full rounded-lg border bg-white py-3 pl-10 pr-4 outline-none focus:border-indigo-500"
          />
        </div>

        {error && (
          <div className="mb-5 flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
            <button onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
          </div>
        ) : filteredTags.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed bg-white p-8 text-center">
            <Hash size={45} className="mb-4 text-slate-300" />

            <h2 className="text-lg font-semibold text-slate-700">
              {search ? "No matching tags" : "No tags yet"}
            </h2>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              {search
                ? "Try a different search term."
                : "Create your first tag to start organizing bookmarks."}
            </p>

            {!search && (
              <button
                onClick={openCreateForm}
                className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Create Tag
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="mb-5 text-sm text-slate-500">
              {filteredTags.length} tag(s)
            </p>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredTags.map((tag) => (
                <TagCard
                  key={tag._id}
                  tag={tag}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onViewBookmarks={handleViewBookmarks}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {formOpen && (
        <TagForm
          tag={editingTag}
          onSubmit={handleSave}
          onClose={closeForm}
        />
      )}
    </div>
  );
};

export default Tags;