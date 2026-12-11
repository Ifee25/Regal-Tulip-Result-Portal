"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabaseClient";

export default function ResetPasswordPage() {
  const [recoveryUserId, setRecoveryUserId] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("Checking your password reset link…");
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const supabase = getBrowserSupabase();
    let active = true;
    let recoveryReceived = false;
    if (!supabase) {
      queueMicrotask(() => {
        if (active) setMessage("The password recovery service is unavailable.");
      });
      return () => { active = false; };
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) {
        recoveryReceived = true;
        setRecoveryUserId(session.user.id);
        setMessage("");
      } else if (event === "INITIAL_SESSION" && !recoveryReceived) {
        setMessage("This password reset link is missing, expired, or already used. Return to staff sign in to request a new one.");
      } else if (event === "SIGNED_OUT") {
        setRecoveryUserId(null);
      }
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function updatePassword(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 6) {
      setMessage("Your new password must contain at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("The two passwords do not match.");
      return;
    }
    const supabase = getBrowserSupabase();
    if (!supabase || !recoveryUserId) {
      setMessage("Request a new password reset link from staff sign in.");
      return;
    }
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user.id !== recoveryUserId) {
        setRecoveryUserId(null);
        setMessage("Your recovery session has ended. Request a new password reset link.");
        return;
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setMessage(error.message);
        return;
      }
      setComplete(true);
      setPassword("");
      setConfirmPassword("");
      setMessage("Password changed successfully.");
    } catch {
      setMessage("Could not update your password. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
    <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Staff recovery</p>
      <h1 className="mt-3 text-2xl font-bold">Reset your password</h1>
      {recoveryUserId && !complete && <form onSubmit={updatePassword} className="mt-6 space-y-4">
        <label className="block text-sm text-slate-300">New password<input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-800 px-3 py-3 text-white outline-none focus:border-sky-400" /></label>
        <label className="block text-sm text-slate-300">Confirm new password<input required type="password" minLength={6} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-800 px-3 py-3 text-white outline-none focus:border-sky-400" /></label>
        <button disabled={loading} className="min-h-12 w-full rounded-2xl bg-sky-500 font-semibold hover:bg-sky-600 disabled:opacity-60">{loading ? "Updating..." : "Update password"}</button>
      </form>}
      {message && <p role="status" className="mt-4 rounded-xl bg-white/10 p-3 text-sm text-slate-200">{message}</p>}
      <Link href="/login" className="mt-5 inline-block text-sm font-semibold text-sky-300">Back to staff sign in</Link>
    </section>
  </main>;
}
