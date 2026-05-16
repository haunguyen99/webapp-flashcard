# Wireframe

## Layout Principles

- mobile-first
- one primary action per screen
- high contrast, clean spacing
- bottom navigation only if needed later; MVP uses page-by-page flow

## 1. Login

```text
--------------------------------
| Flashcard App                |
|                              |
| Learn from Google Sheet      |
|                              |
| [ Sign in with Google ]      |
|                              |
| small helper text            |
--------------------------------
```

## 2. Deck Setup

```text
--------------------------------
| Connect Sheet                |
|                              |
| [ paste Google Sheet URL ]   |
|                              |
| [ Validate ]                 |
|                              |
| Status: not connected        |
| Sync: idle                   |
--------------------------------
```

## 3. Home Dashboard

```text
--------------------------------
| Today                        |
|                              |
| Studied: 24                 |
| Streak: 7 days              |
| Session done: 68%           |
|                              |
| [ Start Session ]           |
| [ Manual Sync ]             |
| [ Sheet Settings ]          |
--------------------------------
```

## 4. Study Session

```text
--------------------------------
| Session 12:34 left           |
|                              |
| FRONT                        |
| card front text              |
|                              |
| [ Flip ]                     |
--------------------------------
| BACK                         |
| card back text               |
| hint text if any             |
|                              |
| [ Easy ] [ Medium ] [ Hard ] |
--------------------------------
```

Behavior:

- tap `Flip` to reveal back
- tap rating to move to next card
- completed card never reappears in same session

## 5. Session Summary

```text
--------------------------------
| Session done                 |
|                              |
| Cards studied: 31            |
| Time spent: 15 min           |
| Avg rating: medium           |
|                              |
| [ Back to Dashboard ]        |
--------------------------------
```

## Empty / Error States

### No deck connected

```text
--------------------------------
| No deck connected            |
| Paste Google Sheet URL to    |
| start syncing cards.         |
|                              |
| [ Connect Sheet ]            |
--------------------------------
```

### Sync error

```text
--------------------------------
| Sync failed                  |
| Check Sheet access or URL.   |
|                              |
| [ Retry Sync ]               |
--------------------------------
```

