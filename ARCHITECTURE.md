# Architecture

## Goal

WebApp Flashcard cho học tập trên điện thoại và trình duyệt web.
Nguồn dữ liệu là 1 Google Sheet, app tự sinh flashcard, chọn thẻ theo lịch sử học, và lưu tiến độ theo từng user.

## High-level Flow

```mermaid
flowchart TD
  A[User on mobile/web] --> B[Next.js app on Vercel]
  B --> C[Google Login]
  B --> D[Firestore]
  B --> E[Google Sheet source]

  F[GitHub Actions cron] --> G[Sync API route]
  G --> E
  G --> D

  B --> H[Session engine]
  H --> D
  H --> B

  B --> I[Manual sync action]
  I --> G
```

## Components

### 1. Next.js App

- UI mobile-first
- Deploy on Vercel
- Handles:
  - login
  - deck setup
  - study session
  - self-rating
  - dashboard
  - manual sync trigger

### 2. Google Login

- Auth entry point
- Ties study progress to a user identity

### 3. Google Sheet Source

- 1 sheet per deck
- 1 fixed tab
- Canonical columns:
  - `front`
  - `back`
  - `tag`
  - `difficulty`
  - `topic`
  - `image`
  - `hint`
- Only `front/back` drive flashcard content.
- Metadata columns are display-only.

### 4. Firestore

Stores:

- `Deck`
- `Card`
- `UserProgress`
- `SessionHistory`
- `SyncState`

### 5. Session Engine

Rules:

- open card = 1 study count
- user rates card as `easy / medium / hard`
- selection mix:
  - 70% weighted
  - 30% random
- once a card is completed in current session, it is hidden from that session
- session ends on time, but user can finish current card

### 6. Sync Job

- GitHub Actions runs every 1 hour
- manual sync also available
- sync reads Google Sheet and normalizes rows into Firestore
- `SyncState` keeps last sync time and status

## Data Model

### Deck

- one logical flashcard set

### Card

- one row from the sheet
- contains:
  - `front`
  - `back`
  - metadata fields for display

### UserProgress

- one record per user per card
- stores:
  - study count
  - last seen time
  - recent self-rating history
  - scoring weight inputs

### SessionHistory

- one record per study session
- stores:
  - start time
  - end time
  - duration
  - card count
  - average self-rating

### SyncState

- one record per deck sync
- stores:
  - last sync time
  - status

## UI Pages

### 1. Login

- Google sign-in

### 2. Deck Setup

- paste Google Sheet URL
- show connection status

### 3. Home / Dashboard

- cards studied
- streak
- session completion %

### 4. Study Session

- show front/back
- let user flip card
- let user rate: easy / medium / hard

### 5. Session Summary

- total cards studied
- total time spent
- average self-rating

## Non-goals for MVP

- multiple decks per user
- editing cards inside app
- export CSV/JSON
- image support in cards
- sharing decks

