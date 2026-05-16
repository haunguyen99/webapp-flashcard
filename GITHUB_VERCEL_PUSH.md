# Push to GitHub and Deploy to Vercel

## Files that should stay out of the repo

Already ignored:

- `node_modules`
- `.next`
- `.npm-cache`
- `.vercel`
- local env files
- local tunnel logs

## Recommended push flow

If `git` is installed on your machine, run this in the project root:

```powershell
git init
git add .
git commit -m "Initial flashcard app"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Deploy flow

After the repo is on GitHub:

```text
Vercel -> Add New -> Project -> Import Git Repository
```

Then set the Firebase env vars from `.env.example` and deploy.

## Notes

- `localhost` will not work in the in-app browser here.
- Use the public Vercel URL after deploy.
- `FIREBASE_PRIVATE_KEY` must keep `\n` escapes when pasted into Vercel.
