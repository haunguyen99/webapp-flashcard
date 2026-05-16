"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { getFirebaseAuth, type AuthUser } from "@/lib/firebase/client";

export function AuthStatus() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();

    return onAuthStateChanged(auth, (nextUser: User | null) => {
      if (!nextUser) {
        setUser(null);
        return;
      }

      setUser({
        uid: nextUser.uid,
        displayName: nextUser.displayName,
        email: nextUser.email,
        photoURL: nextUser.photoURL,
      });
    });
  }, []);

  if (!user) {
    return <strong>Not signed in</strong>;
  }

  return (
    <div className="row">
      <div>
        <div className="muted">Signed in as</div>
        <strong>{user.displayName ?? user.email ?? user.uid}</strong>
      </div>
    </div>
  );
}

export function useAuthUser() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    return onAuthStateChanged(auth, (nextUser: User | null) => {
      if (!nextUser) {
        setUser(null);
        return;
      }

      setUser({
        uid: nextUser.uid,
        displayName: nextUser.displayName,
        email: nextUser.email,
        photoURL: nextUser.photoURL,
      });
    });
  }, []);

  return user;
}
