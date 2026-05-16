"use client";

import { useState } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { getClientFirestore, getCurrentIdToken } from "@/lib/firebase/client";

type Props = {
  userId: string | null;
  deckId: string;
  defaultDeckName?: string;
};

export function DeckSetupPanel({ userId, deckId, defaultDeckName = "Deck" }: Props) {
  const [sheetUrl, setSheetUrl] = useState("");
  const [deckName, setDeckName] = useState(defaultDeckName);
  const [status, setStatus] = useState("Idle");

  async function handleValidate() {
    if (!userId) {
      setStatus("Sign in first");
      return;
    }

    if (!sheetUrl.trim()) {
      setStatus("Sheet URL required");
      return;
    }

    setStatus("Syncing...");

    try {
      const token = await getCurrentIdToken();
      const response = await fetch("/api/sync", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          deckId,
          deckName,
          sheetUrl,
        }),
      });

      const payload = (await response.json()) as { message?: string };
      setStatus(payload.message ?? (response.ok ? "Synced" : "Failed"));

      if (response.ok) {
        const db = getClientFirestore();
        await setDoc(
          doc(db, "decks", deckId),
          {
            name: deckName,
            sheetUrl,
            ownerUserId: userId,
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        );
      }
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : "Sync failed");
    }
  }

  return (
    <section className="card stack">
      <div className="row">
        <div>
          <div className="muted">Deck name</div>
          <strong>{deckName}</strong>
        </div>
        <div>
          <div className="muted">Deck id</div>
          <strong>{deckId}</strong>
        </div>
      </div>
      <input
        className="input"
        placeholder="Deck name"
        value={deckName}
        onChange={(event) => setDeckName(event.target.value)}
      />
      <input
        className="input"
        placeholder="Paste Google Sheet URL"
        value={sheetUrl}
        onChange={(event) => setSheetUrl(event.target.value)}
      />
      <button className="primary-btn" onClick={handleValidate}>
        Validate
      </button>
      <div className="row">
        <span className="muted">Status</span>
        <strong>{status}</strong>
      </div>
    </section>
  );
}
