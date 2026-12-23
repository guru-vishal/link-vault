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
import ConfirmModal from "../components/ui/ConfirmModal";
import { useToast } from "../context/ToastContext";

const Tags = () => {
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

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
      toast.success("Tag updated successfully.");
    } else {
      await createTag(formData);
      toast.success("Tag created successfully.");
    }

    setEditingTag(null);
    await loadTags();
  };

  const handleEdit = (tag) => {
    setEditingTag(tag);
    setFormOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteTargetId(id);
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      setDeleting(true);
      await deleteTag(deleteTargetId);
      setDeleteTargetId(null);
      toast.success("Tag deleted successfully.");
      await loadTags();
    } catch (err) {
      const message = err.response?.data?.message || "Unable to delete tag.";
      setError(message);
      toast.error(message);
    } finally {
      setDeleting(false);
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
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My Tags
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Categorize and discover your saved resources.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadTags}
              className="group rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/40 hover:text-indigo-700"
              title="Refresh tags"
            >
              <RefreshCw size={18} className="transition-transform duration-500 group-hover:rotate-180" />
            </button>

            <button
              onClick={openCreateForm}
              className="lv-btn-shine flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30"
            >
              <Plus size={18} />
              New Tag
            </button>
          </div>
        </div>

        <div className="relative mb-6 max-w-md">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tags..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-xs outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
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
            <Hash size={45} className="lv-icon-float mb-4 text-indigo-300" />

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

            <div className="lv-stagger grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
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

      <ConfirmModal
        open={Boolean(deleteTargetId)}
        title="Delete tag?"
        message="Delete this tag? It will also be removed from associated bookmarks."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => {
          if (!deleting) setDeleteTargetId(null);
        }}
      />
    </div>
  );
};

export default Tags;