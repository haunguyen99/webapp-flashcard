"use client";

import { useEffect, useState } from "react";
import { collection, getCountFromServer, getDocs, limit, query, where } from "firebase/firestore";
import { getClientFirestore } from "@/lib/firebase/client";

type DashboardData = {
  deckName: string;
  studied: number;
  cards: number;
  syncStatus: string;
  syncMessage: string;
};

export function DashboardPanel({ userId }: { userId: string | null }) {
  const [data, setData] = useState<DashboardData>({
    deckName: "No deck",
    studied: 0,
    cards: 0,
    syncStatus: "idle",
    syncMessage: "Connect a Sheet",
  });

  useEffect(() => {
    if (!userId) {
      setData({
        deckName: "No deck",
        studied: 0,
        cards: 0,
        syncStatus: "idle",
        syncMessage: "Sign in first",
      });
      return;
    }

    let cancelled = false;

    async function load() {
      const db = getClientFirestore();
      const decksQuery = query(collection(db, "decks"), where("ownerUserId", "==", userId), limit(1));
      const deckSnap = await getDocs(decksQuery);

      if (cancelled) {
        return;
      }

      if (deckSnap.empty) {
        setData({
          deckName: "No deck",
          studied: 0,
          cards: 0,
          syncStatus: "idle",
          syncMessage: "Paste Google Sheet URL",
        });
        return;
      }

      const deck = deckSnap.docs[0];
      const deckId = deck.id;

      const cardCountSnap = await getCountFromServer(
        query(collection(db, "cards"), where("deckId", "==", deckId)),
      );
      const progressCountSnap = await getCountFromServer(
        query(collection(db, "userProgress"), where("userId", "==", userId), where("deckId", "==", deckId)),
      );
      const syncSnap = await getDocs(query(collection(db, "syncState"), where("deckId", "==", deckId), limit(1)));

      if (cancelled) {
        return;
      }

      const syncDoc = syncSnap.empty ? null : syncSnap.docs[0].data();

      setData({
        deckName: String(deck.data().name ?? "Deck"),
        studied: progressCountSnap.data().count ?? 0,
        cards: cardCountSnap.data().count ?? 0,
        syncStatus: String(syncDoc?.status ?? "idle"),
        syncMessage: String(syncDoc?.message ?? "Ready"),
      });
    }

    void load().catch(() => {
      if (!cancelled) {
        setData({
          deckName: "No deck",
          studied: 0,
          cards: 0,
          syncStatus: "error",
          syncMessage: "Unable to load dashboard",
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <section className="card stack">
      <div className="row">
        <div>
          <div className="muted">Deck</div>
          <strong>{data.deckName}</strong>
        </div>
        <div>
          <div className="muted">Cards</div>
          <strong>{data.cards}</strong>
        </div>
      </div>
      <div className="row">
        <div>
          <div className="muted">Studied</div>
          <strong>{data.studied}</strong>
        </div>
        <div>
          <div className="muted">Sync</div>
          <strong>{data.syncStatus}</strong>
        </div>
      </div>
      <p className="muted" style={{ margin: 0 }}>
        {data.syncMessage}
      </p>
    </section>
  );
}
