"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { login, verifyAuth } from "../actions";
import Link from "next/link";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const isAuth = await verifyAuth();
      if (isAuth) {
        router.push("/admin/dashboard");
      } else {
        setChecking(false);
      }
    }
    checkAuth();
  }, [router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const result = await login(formData);

    if (result.success) {
      router.push("/admin/dashboard");
    } else {
      setError(result.error || "Authentication failed");
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-zinc-400">Verifying session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white px-4">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_50%,var(--primary)_0%,transparent_100%)] opacity-[0.08]"></div>
      
      <div className="w-full max-w-md glass-effect rounded-3xl p-8 border border-white/10 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col items-center text-center mb-8">
          <Link href="/" className="mb-4">
            <span className="text-2xl font-black tracking-wider text-gradient">YESHHSITE</span>
          </Link>
          <h1 className="text-2xl font-bold">Admin Portal</h1>
          <p className="text-sm text-zinc-400 mt-1">Authorized developers only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400 text-center">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 block">Username</label>
            <input
              type="text"
              name="username"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Enter username"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 block">Password</label>
            <input
              type="password"
              name="password"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="••••••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/95 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link href="/" className="text-xs text-zinc-500 hover:text-primary transition-colors">
            ← Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
