# Think Tank

**A modern collaborative platform where users post real-world problems and students work together to solve them.**

Think Tank is a lightweight, responsive web application designed to bridge the gap between problem-solvers and students. Users can post challenges they're facing, while students and professionals can claim ownership, discuss solutions, and track progress through different stages.

---

## 🎯 Features

- ✅ **User Authentication** — Sign up and login with email/password (localStorage-based)
- ✅ **Problem Posting** — Create problems with titles, descriptions, media (images/videos), location, category, and urgency level
- ✅ **Smart Filtering** — Filter problems by 10+ categories (Infrastructure, Safety, Technology, Agriculture, Water, Energy, etc.) and urgency levels
- ✅ **Problem Claiming System** — Users can claim problems to work on them, one claim per user per problem
- ✅ **Status Tracking** — Track solution progress through 3 states: Researching → Building → Completed
- ✅ **Discussion Threads** — Real-time comment system for problem collaboration
- ✅ **Survey/Polls** — Create and vote on surveys to gather feedback on solutions
- ✅ **Responsive Design** — Works seamlessly on mobile, tablet, and desktop
- ✅ **User Profiles** — View your profile and sign out

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite |
| **Routing** | React Router v6 |
| **Storage** | LocalStorage (Browser API) |
| **Styling** | Custom CSS (responsive, clean modern UI) |
| **Build Tool** | Vite v5 |
| **Package Manager** | npm |

---

## 📁 Project Structure

```
/workspaces/jiii/
├── index.html                 # Entry HTML
├── package.json              # Dependencies
├── vite.config.js           # Vite config
├── .gitignore               # Git ignore rules
├── README.md                # This file
│
└── src/
    ├── main.jsx             # React entry point
    ├── App.jsx              # Router & app layout
    ├── styles.css           # Global styles
    ├── localDb.js           # localStorage database layer
    │
    ├── contexts/
    │   └── LocalAuthProvider.jsx  # Auth state management
    │
    ├── components/
    │   ├── Navbar.jsx       # Navigation bar
    │   ├── ProblemCard.jsx  # Problem preview card
    │   └── MediaGallery.jsx # Image/video gallery
    │
    └── pages/
        ├── LoginPage.jsx          # Auth page
        ├── HomePage.jsx           # Problems list with filters
        ├── PostProblem.jsx        # Create problem form
        ├── ProblemDetail.jsx      # Problem view
        ├── ClaimsPage.jsx         # Claims & status tracking
        ├── ThreadPage.jsx         # Discussion comments
        ├── SurveyPage.jsx         # Polls & voting
        └── ProfilePage.jsx        # User profile
```

---

## 🚀 Installation

### Prerequisites
- Node.js 16+ and npm

### Setup

```bash
# Clone the repository (if using Git)
git clone https://github.com/Aleena2007/jiii.git
cd jiii

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## 📋 Run Commands

```bash
# Start dev server (local only)
npm run dev

# Start dev server (accessible on network)
npm run dev -- --host

# Build for production
npm build

# Preview production build locally
npm preview
```

---

## 🌐 Access URLs

**Local:** http://localhost:5173/

**Network:** http://10.0.1.208:5173/ (when using `--host`)

---

## 📊 Database Structure (LocalStorage Collections)

Data is stored in `localStorage` under these keys:

### `app_problems`
```json
[
  {
    "id": "timestamp",
    "title": "string",
    "description": "string",
    "mediaUrls": ["url1", "url2"],
    "location": "string",
    "category": "Infrastructure|Safety|Technology|...",
    "urgency": "Low|Medium|High",
    "createdBy": "userId",
    "createdAt": "ISO timestamp"
  }
]
```

### `app_claims`
```json
[
  {
    "id": "timestamp",
    "problemId": "problemId",
    "userId": "userId",
    "status": "Researching|Building|Completed"
  }
]
```

### `app_comments`
```json
[
  {
    "id": "timestamp",
    "problemId": "problemId",
    "userId": "userId",
    "text": "string",
    "timestamp": "ISO timestamp"
  }
]
```

### `app_surveys`
```json
[
  {
    "id": "timestamp",
    "problemId": "problemId",
    "question": "string",
    "options": [
      {"text": "string", "votes": 0}
    ]
  }
]
```

### `app_accounts` (Auth)
```json
{
  "email@example.com": {
    "id": "timestamp",
    "email": "email@example.com",
    "password": "plaintext",
    "name": "User Name"
  }
}
```

### `app_users`
```json
[
  {
    "id": "userId",
    "name": "string",
    "email": "string"
  }
]
```

---

## 🎛 Available Routes

| Route | Purpose |
|-------|---------|
| `/login` | Sign up / Login page |
| `/home` | Problems feed with filters |
| `/post-problem` | Create new problem |
| `/problem/:id` | View problem details |
| `/claims/:id` | View and claim problem |
| `/thread/:id` | Discussion comments |
| `/survey/:id` | Polls & voting |
| `/profile` | User profile & logout |

---

## 🎨 UI Features

- **Clean Card Design** — All content in styled cards with soft shadows
- **Rounded Corners** — Modern, friendly aesthetic
- **Responsive Grid** — Auto-layout grid system for problem cards
- **Filter Indicators** — Shows active filters with clear badge
- **Color Scheme** — Purple accent (`#6c63ff`), light background
- **Mobile Optimized** — Single-column layout on mobile

---

## 🧪 Testing

To test the app:

1. **Sign up** with any email/password (min 6 chars)
2. **Create a problem** — Add title, description, select category & urgency
3. **Browse problems** — Use filters to narrow results
4. **Claim a problem** — Click "Claimed By" and claim the problem
5. **Post comments** — Go to "Discussion" and post a message
6. **Create survey** — Go to "Survey" and create poll with options
7. **Vote on survey** — Vote on survey options to see results
8. **View profile** — Check your profile and sign out

---

## 📸 Screenshots

*Screenshots section — add 3+ images of:*
-![alt text](image-1.png)
-![alt text](image.png)
[alt text](image-2.png)
![alt text](image-3.png)
- ![alt text](image-4.png)
- ![alt text](image-5.png)- Survey !
![alt text](image-6.png)
---

## 🎥 Demo Video


- Sign up flow
- Creating a problem
- Claiming & updating status
- Discussion & comments
- Survey voting

---

## 🏗 Architecture Diagram

```
┌─────────────────────────────────────────┐
│         React Frontend (Vite)           │
├─────────────────────────────────────────┤
│  App.jsx (Router)                       │
│  ├─ LoginPage                           │
│  ├─ HomePage                            │
│  ├─ PostProblem                         │
│  ├─ ProblemDetail                       │
│  ├─ ClaimsPage                          │
│  ├─ ThreadPage                          │
│  ├─ SurveyPage                          │
│  └─ ProfilePage                         │
├─────────────────────────────────────────┤
│  LocalAuthProvider (Auth Context)       │
│  └─ useAuth() hook                      │
├─────────────────────────────────────────┤
│  localDb.js (Data Layer)                │
│  ├─ Problems CRUD                       │
│  ├─ Claims CRUD                         │
│  ├─ Comments CRUD                       │
│  ├─ Surveys CRUD                        │
│  └─ Users CRUD                          │
├─────────────────────────────────────────┤
│  Browser LocalStorage (Persistent)      │
│  ├─ app_problems                        │
│  ├─ app_claims                          │
│  ├─ app_comments                        │
│  ├─ app_surveys                         │
│  ├─ app_accounts (auth)                 │
│  ├─ app_users                           │
│  └─ app_currentUser (session)           │
└─────────────────────────────────────────┘
```

---

## 📝 Notes

- **Data Persistence** — All data stored in browser localStorage (no backend/database needed)
- **No Authentication Backend** — Simple email/password stored client-side for demo
- **No Media Upload** — Images/videos converted to Data URLs for demo
- **Single-Device** — localStorage is browser-local (data doesn't sync across devices)

For production:
- Migrate to Firebase or a backend API
- Implement proper authentication (JWT, OAuth)
- Add file upload to cloud storage (S3, Firebase Storage)
- Add database (Firestore, PostgreSQL, MongoDB)

---

## 👥 Team Members

- **Project:** Think Tank collaborative problem-solving platform
- **Built for:** Students and problem-solvers

---

## 📄 License

Open source — feel free to use and modify for educational purposes.

---

## 🚀 Next Steps

- [ ] Deploy to Firebase Hosting or Vercel
- [ ] Switch to Firebase backend
- [ ] Add user profiles with avatars
- [ ] Add notifications system
- [ ] Add social features (likes, follows)
- [ ] Add search functionality
- [ ] Add admin dashboard

---

**Happy Problem Solving! 🎯**

# jiii
