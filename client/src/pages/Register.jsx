import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Eye,
  EyeOff,
  Folder,
  Globe,
  Loader2,
  LockKeyhole,
  Mail,
  Sparkles,
  Tags,
  User,
  Vault,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const Register = () => {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Account created! Welcome to LinkVault.");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Full name",
      type: "text",
      autoComplete: "name",
      icon: User,
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      autoComplete: "email",
      icon: Mail,
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: "new-password",
      icon: LockKeyhole,
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: "password",
      autoComplete: "new-password",
      icon: LockKeyhole,
    },
  ];

  return (
    <div className="lv-auth-bg flex min-h-screen w-full items-center justify-center px-4 py-12">
      {/* Drifting aurora orbs */}
      <div
        className="lv-blob -left-28 -top-24 h-96 w-96 bg-indigo-400/50"
        aria-hidden="true"
      />
      <div
        className="lv-blob lv-blob-slow -bottom-28 -right-24 h-96 w-96 bg-sky-300/50"
        style={{ animationDelay: "-6s" }}
        aria-hidden="true"
      />
      <div
        className="lv-blob left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 bg-fuchsia-300/35"
        style={{ animationDelay: "-11s" }}
        aria-hidden="true"
      />

      {/* Twinkling sparkle dots */}
      <span
        className="lv-sparkle left-[18%] top-[22%] h-2 w-2 bg-indigo-400"
        style={{ animationDelay: "0s" }}
        aria-hidden="true"
      />
      <span
        className="lv-sparkle right-[20%] top-[26%] h-2.5 w-2.5 bg-sky-400"
        style={{ animationDelay: "1.4s" }}
        aria-hidden="true"
      />
      <span
        className="lv-sparkle bottom-[22%] left-[24%] h-2 w-2 bg-fuchsia-400"
        style={{ animationDelay: "2.2s" }}
        aria-hidden="true"
      />
      <span
        className="lv-sparkle bottom-[24%] right-[19%] h-1.5 w-1.5 bg-violet-500"
        style={{ animationDelay: "0.8s" }}
        aria-hidden="true"
      />

      {/* Floating glass feature badges (desktop only) */}
      <div
        className="lv-float-pill pointer-events-none fixed left-[8%] top-[28%] hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-indigo-700 shadow-lg shadow-indigo-500/10 backdrop-blur-md xl:flex"
        style={{ "--lv-rot": "-4deg", animationDelay: "0s" }}
        aria-hidden="true"
      >
        <Bookmark size={14} className="text-indigo-500" />
        Smart Bookmarks
      </div>
      <div
        className="lv-float-pill pointer-events-none fixed bottom-[26%] left-[10%] hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-violet-700 shadow-lg shadow-violet-500/10 backdrop-blur-md xl:flex"
        style={{ "--lv-rot": "3deg", animationDelay: "-2.2s" }}
        aria-hidden="true"
      >
        <Folder size={14} className="text-violet-500" />
        Curated Collections
      </div>
      <div
        className="lv-float-pill pointer-events-none fixed right-[9%] top-[32%] hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-sky-700 shadow-lg shadow-sky-500/10 backdrop-blur-md xl:flex"
        style={{ "--lv-rot": "4deg", animationDelay: "-1.1s" }}
        aria-hidden="true"
      >
        <Tags size={14} className="text-sky-500" />
        Color-Coded Tags
      </div>
      <div
        className="lv-float-pill pointer-events-none fixed bottom-[24%] right-[11%] hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-fuchsia-700 shadow-lg shadow-fuchsia-500/10 backdrop-blur-md xl:flex"
        style={{ "--lv-rot": "-3deg", animationDelay: "-3.4s" }}
        aria-hidden="true"
      >
        <Sparkles size={14} className="text-fuchsia-500" />
        Shareable Vaults
      </div>

      <div className="relative z-10 w-full max-w-[440px]">
        <div className="lv-glow-ring lv-card-enter">
          <div className="overflow-hidden rounded-3xl border border-white/90 bg-white/85 shadow-[0_28px_70px_-24px_rgba(79,70,229,0.28),0_10px_28px_-14px_rgba(15,23,42,0.1)] backdrop-blur-2xl">
            <div className="lv-gradient-flow h-1.5 w-full" />

            <div className="p-8 sm:p-10">
              <div
                className="lv-fade-up mb-8 flex flex-col items-center text-center"
                style={{ "--lv-delay": "60ms" }}
              >
                <div className="lv-logo-float mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/35 ring-4 ring-white/80">
                  <Vault size={28} strokeWidth={2.2} />
                </div>

                <h1 className="lv-shimmer-text text-3xl font-extrabold tracking-tight">
                  LinkVault
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  Create your personal knowledge vault.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                {fields.map(
                  ({ name, label, type, autoComplete, icon: Icon }, index) => {
                    const isPassword = type === "password";
                    const inputType =
                      isPassword && showPasswords ? "text" : type;

                    return (
                      <div
                        key={name}
                        className="lv-fade-up"
                        style={{ "--lv-delay": `${120 + index * 55}ms` }}
                      >
                        <label
                          htmlFor={`register-${name}`}
                          className="mb-1.5 block text-sm font-medium text-slate-700"
                        >
                          {label}
                        </label>

                        <div className="group flex items-center rounded-xl border border-slate-200/90 bg-slate-50/75 px-3.5 transition duration-200 hover:border-indigo-300 hover:bg-white focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/15">
                          <Icon
                            size={18}
                            className="shrink-0 text-slate-400 transition duration-200 group-focus-within:scale-110 group-focus-within:text-indigo-500"
                          />

                          <input
                            id={`register-${name}`}
                            type={inputType}
                            name={name}
                            value={form[name]}
                            onChange={handleChange}
                            placeholder={label}
                            autoComplete={autoComplete}
                            className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                            required
                          />

                          {name === "password" && (
                            <button
                              type="button"
                              onClick={() => setShowPasswords((prev) => !prev)}
                              aria-label={
                                showPasswords
                                  ? "Hide passwords"
                                  : "Show passwords"
                              }
                              className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                            >
                              {showPasswords ? (
                                <EyeOff size={17} />
                              ) : (
                                <Eye size={17} />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  }
                )}

                {error && (
                  <div
                    role="alert"
                    className="lv-shake flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/95 px-3.5 py-3 text-sm text-red-700 shadow-xs"
                  >
                    <AlertCircle size={17} className="mt-0.5 shrink-0 text-red-500" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="lv-fade-up" style={{ "--lv-delay": "360ms" }}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="lv-btn-shine group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/35 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:translate-y-0 disabled:opacity-65 disabled:shadow-none"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div
                className="lv-fade-up mt-7 border-t border-slate-100 pt-6 text-center"
                style={{ "--lv-delay": "420ms" }}
              >
                <p className="text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-indigo-600 transition hover:text-fuchsia-600 hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="lv-fade-up mt-6 flex flex-col items-center gap-2 text-center"
          style={{ "--lv-delay": "480ms" }}
        >
          <Link
            to="/shared"
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/70 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
          >
            <Globe size={13} />
            Explore Shared Collections
            <ArrowRight size={13} />
          </Link>
          <p className="text-xs font-medium text-slate-500/80">
            Organize bookmarks, collections &amp; tags in one calm workspace.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
