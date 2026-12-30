"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@webteam.studio");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col justify-between p-6 sm:p-12 swiss-grid-dark">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#AAAAAA] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Website</span>
        </Link>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
          Studio Console
        </span>
      </div>

      <div className="mx-auto w-full max-w-md border border-white/15 bg-[#191919] p-8 sm:p-10 space-y-8">
        <div className="space-y-2">
          <div className="flex h-11 w-11 items-center justify-center bg-[#FF5C00] text-white">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-white pt-2">
            ADMIN ACCESS
          </h1>
          <p className="text-xs leading-relaxed text-[#AAAAAA]">
            Sign in to manage website content, services, projects,
            testimonials, statistics, media assets, SEO, and client enquiries.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <label className="block space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
              Admin Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-white focus:border-[#FF5C00] focus:outline-none"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
              Password
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full border border-white/15 bg-[#111111] px-4 py-3 text-sm text-white focus:border-[#FF5C00] focus:outline-none"
            />
          </label>

          {error ? (
            <p className="border-l-2 border-[#FF5C00] bg-[#FF5C00]/10 px-3 py-2 text-xs font-semibold text-[#FF5C00]">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 bg-[#FF5C00] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#111111] disabled:opacity-50"
          >
            <span>{loading ? "Authenticating..." : "Sign In"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        <div className="border-t border-white/10 pt-4 text-[11px] text-[#AAAAAA] leading-relaxed">
          Default development credentials are configured in{" "}
          <code className="text-white">.env.example</code> (`ADMIN_EMAIL` /
          `ADMIN_PASSWORD`). Set strong secrets in `.env.local` before
          deployment.
        </div>
      </div>

      <div className="text-center text-xs text-[#AAAAAA]">
        Protected by HTTP-only signed JWT sessions.
      </div>
    </div>
  );
}
