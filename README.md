# Think Tank

Lightweight React + Firebase starter for the "Think Tank" app — a platform for posting real-world problems and collaborative student solutions.

Features implemented in this scaffold:
- React + Vite app skeleton
- Firebase placeholders (auth, Firestore, storage)
- Pages: Login, Home, Post Problem, Problem Detail, Claims, Thread, Survey
- Components: Navbar, ProblemCard, MediaGallery
- Clean responsive styling

Getting started
1. Install dependencies:

```bash
npm install
```

2. Add your Firebase config: edit `src/firebase.js` and replace the placeholder values.

3. Run the dev server:

```bash
npm run dev
```

Routes
- `/login` — Authentication page
- `/home` — Problems list
- `/post-problem` — Post a new problem
- `/problem/:id` — Problem detail
- `/claims/:id` — Claims/status page
- `/thread/:id` — Discussion
- `/survey/:id` — Polls

Notes
- The app expects Firestore collections: `users`, `problems`, `claims`, `comments`, `surveys`.
- This scaffold includes basic Firestore usage — secure rules, input validation and production hardening are left to you.

If you want, I can now:
- Run `npm install` and start the dev server here
- Add more UI polish or authentication guard logic
# jiii