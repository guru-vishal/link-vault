import { useEffect, useState } from "react";
import { X } from "lucide-react";

const CollectionForm = ({ collection, onSubmit, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (collection) {
      setForm({
        name: collection.name || "",
        description: collection.description || "",
      });
    } else {
      setForm({ name: "", description: "" });
    }
  }, [collection]);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Collection name is required.");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        name: form.name.trim(),
        description: form.description.trim(),
      });

      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save collection. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="lv-card-enter my-auto w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            {collection ? "Edit Collection" : "Create Collection"}
          </h2>

          <button onClick={onClose} aria-label="Close form">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Collection name *
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Programming Resources"
              maxLength={100}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe what this collection contains..."
              maxLength={500}
              rows={4}
              className="w-full resize-none rounded-lg border p-3 outline-none focus:border-indigo-500"
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {form.description.length}/500
            </p>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-5 py-2 text-sm hover:bg-slate-50"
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
                : collection
                  ? "Save Changes"
                  : "Create Collection"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CollectionForm;