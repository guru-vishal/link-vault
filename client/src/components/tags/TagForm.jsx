import { useEffect, useState } from "react";
import { X } from "lucide-react";

const DEFAULT_COLOR = "#64748b";

const TagForm = ({ tag, onSubmit, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    color: DEFAULT_COLOR,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (tag) {
      setForm({
        name: tag.name || "",
        color: tag.color || DEFAULT_COLOR,
      });
    } else {
      setForm({
        name: "",
        color: DEFAULT_COLOR,
      });
    }
  }, [tag]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Tag name is required.");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        name: form.name.trim(),
        color: form.color,
      });

      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save tag. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="lv-card-enter w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            {tag ? "Edit Tag" : "Create Tag"}
          </h2>

          <button onClick={onClose} aria-label="Close form">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Tag name *
            </label>

            <input
              type="text"
              value={form.name}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
              placeholder="e.g. JavaScript"
              maxLength={40}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Tag color
            </label>

            <div className="flex items-center gap-4">
              <input
                type="color"
                value={form.color}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    color: event.target.value,
                  }))
                }
                className="h-12 w-16 cursor-pointer rounded-lg border p-1"
              />

              <input
                type="text"
                value={form.color}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    color: event.target.value,
                  }))
                }
                pattern="^#[0-9A-Fa-f]{6}$"
                className="w-full rounded-lg border p-3 uppercase outline-none focus:border-indigo-500"
                aria-label="Hex color code"
              />
            </div>

            <div className="mt-4">
              <p className="mb-2 text-xs text-slate-400">Preview</p>

              <span
                className="inline-flex rounded-full px-4 py-2 text-sm font-medium"
                style={{
                  color: form.color,
                  backgroundColor: `${form.color}20`,
                }}
              >
                {form.name || "Your tag"}
              </span>
            </div>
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
                : tag
                  ? "Save Changes"
                  : "Create Tag"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TagForm;