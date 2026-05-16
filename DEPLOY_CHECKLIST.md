# Deploy Checklist

## 1. Push code to GitHub

- Tạo repo mới
- Push toàn bộ workspace hiện tại lên repo đó

## 2. Create Vercel project

- Import GitHub repo vào Vercel
- Framework: `Next.js`

## 3. Set Vercel env vars

### Public client vars

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### Server vars

```env
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...
```

### Notes

- `FIREBASE_PRIVATE_KEY` phải giữ `\n` literal nếu paste vào Vercel.
- Nếu key bị lỗi, đổi sang format có newline escaped.

## 4. Firebase Auth

- Bật Google Sign-in
- Add Vercel domain vào Authorized Domains
- Add local dev domain nếu cần:
  - `localhost`
  - `127.0.0.1`

## 5. Firestore

- Tạo Firestore database
- Verify collections:
  - `decks`
  - `cards`
  - `userProgress`
  - `sessionHistory`
  - `syncState`

## 6. Google Sheet

- 1 deck = 1 Google Sheet
- 1 tab cố định
- Header:
  - `front`
  - `back`
  - `tag`
  - `difficulty`
  - `topic`
  - `image`
  - `hint`

## 7. Deploy

- Trigger deploy on Vercel
- Open public URL
- Use public URL in in-app browser

## 8. Sanity check

- Google sign-in works
- Deck setup saves
- Sync returns success
- Dashboard shows deck data

