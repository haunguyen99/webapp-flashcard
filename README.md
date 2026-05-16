# WebApp Flashcard

WebApp Flashcard học tập, đọc dữ liệu từ Google Sheet, đồng bộ tiến độ bằng Firebase/Firestore, deploy trên Vercel.

## Tech Stack

- Next.js
- Vercel
- Firebase Auth
- Firestore
- Google Sheet as source of truth

## Local Dev

```bash
npm install
npm run dev
```

## Deploy to Vercel

### 1. Push repo to GitHub

- Tạo repo mới trên GitHub
- Push toàn bộ workspace này lên repo đó

### 2. Import repo into Vercel

- Vào Vercel
- Chọn `Add New -> Project`
- Import GitHub repo
- Framework sẽ tự nhận là `Next.js`

### 3. Add environment variables

Set các biến sau trong Vercel:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

### 4. Deploy

- Bấm deploy
- Vercel sẽ tạo URL public
- Dùng URL đó thay cho `localhost` trong in-app browser

## Firebase Setup

### Firebase Auth

- Bật Google Sign-in
- Thêm domain Vercel vào authorized domains

### Firestore

- Tạo Firestore database
- App dùng collections:
  - `decks`
  - `cards`
  - `userProgress`
  - `sessionHistory`
  - `syncState`

## Google Sheet Setup

- 1 deck = 1 Google Sheet
- 1 tab cố định
- Header cần có:
  - `front`
  - `back`
  - `tag`
  - `difficulty`
  - `topic`
  - `image`
  - `hint`

## Notes

- App local đang chạy được
- In-app browser không truy cập được `localhost`, nên cần URL public từ Vercel
- `Google Sheet` là source of truth
- `Sheet URL` phải public hoặc app phải có quyền đọc qua cách sync đã chọn

