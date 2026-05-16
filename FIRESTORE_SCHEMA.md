# Firestore Schema

## Collections

### `decks`

One document per deck.

Fields:

- `name`: string
- `sheetUrl`: string
- `sheetId`: string
- `sheetTabName`: string
- `ownerUserId`: string
- `createdAt`: timestamp
- `updatedAt`: timestamp

Example document id: `deck_abc123`

---

### `cards`

One document per flashcard row.

Fields:

- `deckId`: string
- `rowId`: string
- `front`: string
- `back`: string
- `tag`: string
- `difficulty`: string
- `topic`: string
- `image`: string
- `hint`: string
- `sourceHash`: string
- `createdAt`: timestamp
- `updatedAt`: timestamp

Notes:

- `sourceHash` is used to detect sheet changes.
- metadata fields are stored for display only.

Example document id: `card_xyz789`

---

### `userProgress`

One document per user per card.

Suggested document id pattern:

- `userId_cardId`

Fields:

- `userId`: string
- `deckId`: string
- `cardId`: string
- `studyCount`: number
- `easyCount`: number
- `mediumCount`: number
- `hardCount`: number
- `lastSeenAt`: timestamp
- `lastRating`: string
- `weightScore`: number
- `hiddenInActiveSession`: boolean
- `updatedAt`: timestamp

Notes:

- `studyCount` increments on every card open.
- `hiddenInActiveSession` prevents repeat display in current session.
- `weightScore` is derived from study history and self-rating.

---

### `sessionHistory`

One document per study session.

Fields:

- `userId`: string
- `deckId`: string
- `startedAt`: timestamp
- `endedAt`: timestamp
- `durationMinutes`: number
- `cardsStudied`: number
- `averageRating`: string
- `status`: string

Suggested `status` values:

- `active`
- `completed`
- `expired`

---

### `syncState`

One document per deck.

Fields:

- `deckId`: string
- `lastSyncAt`: timestamp
- `status`: string
- `message`: string
- `updatedAt`: timestamp

Suggested `status` values:

- `idle`
- `running`
- `success`
- `error`

---

## Query Patterns

### Load deck

```text
decks where ownerUserId = currentUser
```

### Load cards for deck

```text
cards where deckId = selectedDeckId
```

### Load progress for session engine

```text
userProgress where userId = currentUser and deckId = selectedDeckId
```

### Load session history

```text
sessionHistory where userId = currentUser and deckId = selectedDeckId
```

### Load sync state

```text
syncState where deckId = selectedDeckId
```

## Index Notes

Likely composite indexes:

- `cards(deckId, updatedAt)`
- `userProgress(userId, deckId)`
- `userProgress(userId, deckId, hiddenInActiveSession)`
- `sessionHistory(userId, deckId, startedAt)`
- `syncState(deckId, updatedAt)`

## Minimal MVP Constraints

- 1 user owns 1 deck for MVP.
- 1 Google Sheet maps to 1 deck.
- App does not edit cards.
- Google Sheet remains source of truth.

