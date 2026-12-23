import { useCallback, useEffect, useState } from "react";
import { Plus, Bookmark } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import api from "../services/api";

import {
  getBookmarks,
  createBookmark,
  updateBookmark,
  deleteBookmark,
  toggleFavorite,
  toggleArchive,
  changeReadingStatus,
} from "../services/bookmarkService";

import BookmarkCard from "../components/bookmarks/BookmarkCard";
import BookmarkForm from "../components/bookmarks/BookmarkForm";
import BookmarkFilters from "../components/bookmarks/BookmarkFilters";
import ConfirmModal from "../components/ui/ConfirmModal";
import { useToast } from "../context/ToastContext";

const initialFilters = {
  search: "",
  collection: "",
  tag: "",
  readingStatus: "",
  isFavorite: "",
  isArchived: false,
  sortBy: "createdAt",
  order: "desc",
};

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [collections, setCollections] = useState([]);
  const [tags, setTags] = useState([]);

  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState(() => ({
    ...initialFilters,
    tag: searchParams.get("tag") || "",
  }));
  const [formOpen, setFormOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const toast = useToast();

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBookmarks = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page,
          limit: 12,
          sortBy: filters.sortBy,
          order: filters.order,
          isArchived: String(filters.isArchived),
        };

        if (filters.search.trim()) params.search = filters.search.trim();
        if (filters.collection) params.collection = filters.collection;
        if (filters.tag) params.tag = filters.tag;
        if (filters.readingStatus) {
          params.readingStatus = filters.readingStatus;
        }
        if (filters.isFavorite !== "") {
          params.isFavorite = filters.isFavorite;
        }

        const result = await getBookmarks(params);

        setBookmarks(result.bookmarks || []);
        setPagination(
          result.pagination || {
            page,
            totalPages: 1,
            total: result.bookmarks?.length || 0,
          },
        );
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load bookmarks.");
      } finally {
        setLoading(false);
      }
    },
    [filters],
  );

  const loadResources = async () => {
    try {
      const [collectionResponse, tagResponse] = await Promise.all([
        api.get("/collections"),
        api.get("/tags"),
      ]);

      const collectionData = collectionResponse.data.data;
      const tagData = tagResponse.data.data;

      setCollections(collectionData.collections || collectionData || []);

      setTags(tagData.tags || tagData || []);
    } catch (err) {
      console.error("Unable to load collections and tags:", err);
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBookmarks(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [loadBookmarks]);

  const handleSave = async (formData) => {
    if (editingBookmark) {
      await updateBookmark(editingBookmark._id, formData);
      toast.success("Bookmark updated successfully.");
    } else {
      await createBookmark(formData);
      toast.success("Bookmark added to your vault.");
    }

    setEditingBookmark(null);
    await loadBookmarks(1);
  };

  const handleEdit = (bookmark) => {
    setEditingBookmark(bookmark);
    setFormOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteTargetId(id);
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      setDeleting(true);
      await deleteBookmark(deleteTargetId);
      setDeleteTargetId(null);
      toast.success("Bookmark permanently deleted.");
      await loadBookmarks(pagination.page);
    } catch (err) {
      const message = err.response?.data?.message || "Unable to delete bookmark.";
      setError(message);
      toast.error(message);
    } finally {
      setDeleting(false);
    }
  };

  const handleFavorite = async (id) => {
    try {
      const target = bookmarks.find((item) => item._id === id);
      await toggleFavorite(id);
      toast.success(
        target?.isFavorite ? "Removed from favorites." : "Added to favorites."
      );
      await loadBookmarks(pagination.page);
    } catch (err) {
      const message = err.response?.data?.message || "Unable to update favorite.";
      setError(message);
      toast.error(message);
    }
  };

  const handleArchive = async (id) => {
    try {
      const target = bookmarks.find((item) => item._id === id);
      await toggleArchive(id);
      toast.info(
        target?.isArchived ? "Bookmark restored." : "Bookmark moved to archive."
      );
      await loadBookmarks(pagination.page);
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to update archive status.";
      setError(message);
      toast.error(message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await changeReadingStatus(id, status);
      toast.success(`Reading status updated to ${status}.`);
      await loadBookmarks(pagination.page);
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to update reading status.";
      setError(message);
      toast.error(message);
    }
  };

  const openCreateForm = () => {
    setEditingBookmark(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingBookmark(null);
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Bookmarks</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Save and organize your favorite resources.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="lv-btn-shine flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30"
          >
            <Plus size={18} />
            Add Bookmark
          </button>
        </div>

        <div className="mb-6">
          <BookmarkFilters
            filters={filters}
            setFilters={setFilters}
            collections={collections}
            tags={tags}
          />
        </div>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {pagination.total || 0} bookmark(s) found
          </p>

          <p className="text-xs text-slate-400">
            Page {pagination.page || 1} of {pagination.totalPages || 1}
          </p>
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
        ) : bookmarks.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-xs">
            <Bookmark size={42} className="lv-icon-float mb-4 text-indigo-300" />

            <h2 className="text-lg font-semibold text-slate-700">
              No bookmarks found
            </h2>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Try changing your filters or add your first bookmark to your
              knowledge vault.
            </p>

            <button
              onClick={openCreateForm}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Add your first bookmark
            </button>
          </div>
        ) : (
          <div className="lv-stagger grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {bookmarks.map((bookmark) => (
              <BookmarkCard
                key={bookmark._id}
                bookmark={bookmark}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onFavorite={handleFavorite}
                onArchive={handleArchive}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}

        {!loading && pagination.totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              disabled={pagination.page <= 1}
              onClick={() => loadBookmarks(pagination.page - 1)}
              className="rounded-lg border bg-white px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm text-slate-600">
              {pagination.page} / {pagination.totalPages}
            </span>

            <button
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => loadBookmarks(pagination.page + 1)}
              className="rounded-lg border bg-white px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {formOpen && (
        <BookmarkForm
          bookmark={editingBookmark}
          collections={collections}
          tags={tags}
          onSubmit={handleSave}
          onClose={closeForm}
        />
      )}

      <ConfirmModal
        open={Boolean(deleteTargetId)}
        title="Delete bookmark?"
        message="Are you sure you want to permanently delete this bookmark?"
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

export default Bookmarks;
