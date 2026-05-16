"use client";

import { signOutUser } from "@/lib/firebase/client";

export function SignOutButton() {
  return (
    <button className="secondary-btn" onClick={() => signOutUser()}>
      Sign out
    </button>
  );
}
