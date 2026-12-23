import { useCallback, useEffect, useState } from "react";
import { Plus, Folder, RefreshCw } from "lucide-react";

import {
  getCollections,
  createCollection,
  updateCollection,
  deleteCollection,
  updateCollectionVisibility,
} from "../services/collectionService";

import CollectionCard from "../components/collections/CollectionCard";
import CollectionForm from "../components/collections/CollectionForm";
import ConfirmModal from "../components/ui/ConfirmModal";
import { useToast } from "../context/ToastContext";

const Collections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const toast = useToast();

  const loadCollections = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getCollections();

      setCollections(result.collections || result || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load collections."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCollections();
  }, [loadCollections]);

  const handleSave = async (formData) => {
    if (editingCollection) {
      await updateCollection(editingCollection._id, formData);
      toast.success("Collection updated successfully.");
    } else {
      await createCollection(formData);
      toast.success("Collection created successfully.");
    }

    setEditingCollection(null);
    await loadCollections();
  };

  const handleEdit = (collection) => {
    setEditingCollection(collection);
    setFormOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteTargetId(id);
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      setDeleting(true);
      await deleteCollection(deleteTargetId);
      setDeleteTargetId(null);
      toast.success("Collection deleted successfully.");
      await loadCollections();
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to delete collection.";
      setError(message);
      toast.error(message);
    } finally {
      setDeleting(false);
    }
  };

  const handleVisibilityChange = async (id, visibility) => {
    try {
      const result = await updateCollectionVisibility(id, visibility);

      const updated = result.collection || result;

      setCollections((previous) =>
        previous.map((collection) =>
          collection._id === id
            ? { ...collection, ...updated }
            : collection
        )
      );

      toast.success(
        visibility === "public"
          ? "Collection is now public and shareable."
          : "Collection is now private."
      );
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Unable to update collection visibility.";
      setError(message);
      toast.error(message);

      await loadCollections();
    }
  };

  const handleCopyLink = async (shareId) => {
    const shareUrl = `${window.location.origin}/shared/${encodeURIComponent(
      shareId
    )}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Public collection link copied!");
    } catch {
      const message =
        "Unable to copy the link. Please check browser permissions.";
      setError(message);
      toast.error(message);
    }
  };

  const openCreateForm = () => {
    setEditingCollection(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingCollection(null);
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My Collections
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Organize your bookmarks into meaningful groups.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadCollections}
              className="group rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/40 hover:text-indigo-700"
              title="Refresh collections"
            >
              <RefreshCw size={18} className="transition-transform duration-500 group-hover:rotate-180" />
            </button>

            <button
              onClick={openCreateForm}
              className="lv-btn-shine flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30"
            >
              <Plus size={18} />
              New Collection
            </button>
          </div>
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
        ) : collections.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed bg-white p-8 text-center">
            <Folder size={45} className="lv-icon-float mb-4 text-indigo-300" />

            <h2 className="text-lg font-semibold text-slate-700">
              No collections yet
            </h2>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Create your first collection to organize your saved resources.
            </p>

            <button
              onClick={openCreateForm}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Create Collection
            </button>
          </div>
        ) : (
          <>
            <div className="mb-5 text-sm text-slate-500">
              {collections.length} collection(s)
            </div>

            <div className="lv-stagger grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {collections.map((collection) => (
                <CollectionCard
                  key={collection._id}
                  collection={collection}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onVisibilityChange={handleVisibilityChange}
                  onCopyLink={handleCopyLink}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {formOpen && (
        <CollectionForm
          collection={editingCollection}
          onSubmit={handleSave}
          onClose={closeForm}
        />
      )}

      <ConfirmModal
        open={Boolean(deleteTargetId)}
        title="Delete collection?"
        message="Delete this collection? Its bookmarks will remain in your account but will no longer belong to this collection."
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

export default Collections;