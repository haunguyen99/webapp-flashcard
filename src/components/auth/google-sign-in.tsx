"use client";

import { useState } from "react";
import { signInWithGoogle } from "@/lib/firebase/client";

export function GoogleSignInButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    setLoading(true);
    setError(null);

    try {
      await signInWithGoogle();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="stack">
      <button className="primary-btn" onClick={handleSignIn} disabled={loading}>
        {loading ? "Signing in..." : "Sign in with Google"}
      </button>
      {error ? <p className="muted">{error}</p> : null}
    </div>
  );
}
