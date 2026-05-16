import { getAdminFirestore, nowTimestamp } from "./firebase/firestore";
import { readSheetRows } from "./google-sheet";

export type SyncResult = {
  deckId: string;
  cardsUpserted: number;
  status: "success" | "error";
  message: string;
};

function makeSourceHash(row: {
  front: string;
  back: string;
  tag?: string;
  difficulty?: string;
  topic?: string;
  image?: string;
  hint?: string;
}) {
  return JSON.stringify(row);
}

export async function syncDeckFromSheet({
  deckId,
  sheetUrl,
  ownerUserId,
  deckName,
}: {
  deckId: string;
  sheetUrl: string;
  ownerUserId?: string;
  deckName?: string;
}): Promise<SyncResult> {
  const db = getAdminFirestore();
  const syncStateRef = db.collection("syncState").doc(deckId);
  const deckRef = db.collection("decks").doc(deckId);

  await syncStateRef.set(
    {
      deckId,
      lastSyncAt: nowTimestamp(),
      status: "running",
      message: "Sync started",
      updatedAt: nowTimestamp(),
    },
    { merge: true },
  );

  try {
    const rows = await readSheetRows(sheetUrl);
    const batch = db.batch();
    let cardsUpserted = 0;

    for (const row of rows) {
      const cardId = `${deckId}_${row.rowId}`;
      batch.set(
        db.collection("cards").doc(cardId),
        {
          deckId,
          rowId: row.rowId,
          front: row.front,
          back: row.back,
          tag: row.tag ?? "",
          difficulty: row.difficulty ?? "",
          topic: row.topic ?? "",
          image: row.image ?? "",
          hint: row.hint ?? "",
          sourceHash: makeSourceHash(row),
          createdAt: nowTimestamp(),
          updatedAt: nowTimestamp(),
        },
        { merge: true },
      );
      cardsUpserted += 1;
    }

    batch.set(
      deckRef,
      {
        name: deckName ?? "Deck",
        sheetUrl,
        ownerUserId: ownerUserId ?? "",
        updatedAt: nowTimestamp(),
      },
      { merge: true },
    );

    batch.set(
      syncStateRef,
      {
        deckId,
        lastSyncAt: nowTimestamp(),
        status: "success",
        message: `Synced ${cardsUpserted} cards`,
        updatedAt: nowTimestamp(),
      },
      { merge: true },
    );

    await batch.commit();

    return {
      deckId,
      cardsUpserted,
      status: "success",
      message: `Synced ${cardsUpserted} cards`,
    };
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Sync failed";

    await syncStateRef.set(
      {
        deckId,
        lastSyncAt: nowTimestamp(),
        status: "error",
        message,
        updatedAt: nowTimestamp(),
      },
      { merge: true },
    );

    return {
      deckId,
      cardsUpserted: 0,
      status: "error",
      message,
    };
  }
}
