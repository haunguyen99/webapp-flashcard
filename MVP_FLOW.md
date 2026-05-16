# MVP Flow

## Entry Flow

```mermaid
flowchart TD
  A[Open app] --> B[Google Login]
  B --> C[Deck Setup]
  C --> D[Home Dashboard]
  D --> E[Start Session]
  E --> F[Study Card]
  F --> G[Flip Card]
  G --> H[Rate easy/medium/hard]
  H --> F
  H --> I[Session Summary]
  D --> J[Manual Sync]
```

## Screens

### 1. Login

- Google sign-in button
- short intro

### 2. Deck Setup

- paste Google Sheet URL
- validate access
- show connection status
- show sync state

### 3. Home Dashboard

- total studied cards
- streak
- session completion percentage
- manual sync button
- start session button

### 4. Study Session

- show front side
- flip to back
- show hint if present
- rate card:
  - easy
  - medium
  - hard

Rules:

- opening card increments study count
- completed card is hidden from current session

### 5. Session Summary

- cards studied
- total time spent
- average self-rating
- back to dashboard button

## State Transitions

### Login -> Deck Setup

User authenticated but deck not linked.

### Deck Setup -> Dashboard

Sheet URL accepted and sync successful.

### Dashboard -> Study Session

User starts a session.

### Study Session -> Session Summary

Session timer ends and current card finishes.

### Summary -> Dashboard

User returns to home.

## MVP Scope Boundaries

- no multiple decks
- no in-app card editing
- no export
- no image handling
- no sharing
- no advanced analytics

