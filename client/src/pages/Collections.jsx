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

const Collections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);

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
    } else {
      await createCollection(formData);
    }

    setEditingCollection(null);
    await loadCollections();
  };

  const handleEdit = (collection) => {
    setEditingCollection(collection);
    setFormOpen(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this collection? Its bookmarks will remain in your account but will no longer belong to this collection."
    );

    if (!confirmed) return;

    try {
      await deleteCollection(id);
      await loadCollections();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete collection."
      );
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
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update collection visibility."
      );

      await loadCollections();
    }
  };

  const handleCopyLink = async (shareId) => {
    const shareUrl = `${window.location.origin}/shared/${encodeURIComponent(
      shareId
    )}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Public collection link copied!");
    } catch {
      setError("Unable to copy the link. Please check browser permissions.");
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
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              My Collections
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Organize your bookmarks into meaningful groups.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadCollections}
              className="rounded-lg border bg-white p-3 text-slate-600 hover:bg-slate-100"
              title="Refresh collections"
            >
              <RefreshCw size={18} />
            </button>

            <button
              onClick={openCreateForm}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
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
            <Folder size={45} className="mb-4 text-slate-300" />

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

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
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
    </div>
  );
};

export default Collections;