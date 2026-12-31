"use client";

import { Eye, EyeOff, Lock, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface AdminLoginFormProps {
  configured: boolean;
}

export default function AdminLoginForm({ configured }: AdminLoginFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="admin-login-section">
      <div className="admin-login-card">
        <span className="admin-login-icon" aria-hidden="true">
          <Lock size={22} />
        </span>
        <p className="eyebrow">Standalone Backend Portal</p>
        <h1>
          SAHIL Multimedia <em>Admin</em>
        </h1>
        <p className="admin-login-copy">
          Sign in to submit, edit, draft, publish, or delete blog posts and
          creatives/projects synced to your live website via MongoDB.
        </p>

        {!configured && (
          <div className="admin-setup-banner" role="alert">
            <ShieldAlert size={18} aria-hidden="true" />
            <div>
              <strong>One-time setup required</strong>
              <p>
                Set <code>ADMIN_PASSWORD</code> and <code>MONGODB_URI</code>{" "}
                (matching your main website) in <code>.env.local</code> or your
                Vercel Project Environment Variables, then redeploy/restart.
              </p>
            </div>
          </div>
        )}

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-password">Admin password</label>
          <div className="admin-password-wrap">
            <input
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter admin password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={!configured || loading}
              required
            />
            <button
              type="button"
              className="admin-eye-btn"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={!configured}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {error && (
            <p className="admin-status-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="button button-dark admin-login-submit"
            disabled={!configured || loading}
          >
            {loading ? "Signing in..." : "Sign in to Studio"}
          </button>
        </form>
      </div>
    </section>
  );
}
