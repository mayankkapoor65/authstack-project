# 🔐 AuthStack — Role-Based Authentication System

Full-stack Role-Based Authentication System built with **React + Vite** (frontend) and **Django REST Framework** (backend), using **Firebase Authentication** and **Cloud Firestore**.

---

## 📁 Project Structure

```
authstack/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx              ← Sidebar + header shell
│   │   │   ├── ProtectedRoute.jsx      ← Guards routes by role
│   │   │   └── StatCard.jsx            ← Animated metric card
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx         ← Global auth state
│   │   ├── hooks/
│   │   │   └── useAuth.js              ← useAuth() shortcut
│   │   ├── pages/
│   │   │   ├── Login.jsx               ← Login + auth animation
│   │   │   ├── AdminDashboard.jsx      ← Admin-only view
│   │   │   ├── ManagerDashboard.jsx    ← Manager view
│   │   │   ├── ViewerDashboard.jsx     ← Viewer view
│   │   │   └── Unauthorized.jsx
│   │   ├── services/
│   │   │   ├── firebase.js             ← Firebase SDK init
│   │   │   └── api.js                  ← Axios → Django calls
│   │   ├── App.jsx                     ← Routes
│   │   └── main.jsx                    ← Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── authstack/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── authentication/
│   │   ├── firebase_admin.py           ← Firebase Admin SDK singleton
│   │   ├── views.py                    ← verify_token + health_check
│   │   └── urls.py
│   ├── manage.py
│   ├── seed_users.py                   ← One-time user creation script
│   └── requirements.txt
│
└── .gitignore
```

---

##  Prerequisites

Make sure you have these installed before starting:

- **Python** 3.10+ → https://www.python.org/downloads/
- **Node.js** 18+ → https://nodejs.org/
- **pip** (comes with Python)

---

##  STEP 1 — Firebase Console Setup

### 1.1 Create Firebase Project
1. Go to **https://console.firebase.google.com**
2. Click **"Add project"** → Name it anything (e.g. `authstack`)
3. Disable Google Analytics (optional) → **Create project**

### 1.2 Enable Email/Password Auth
1. Left sidebar → **Build → Authentication**
2. Click **"Get started"**
3. **Sign-in method** tab → Click **"Email/Password"** → Toggle **Enable** → **Save**

### 1.3 Create Firestore Database
1. Left sidebar → **Build → Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** → **Next**
4. Select region (e.g. `asia-south1` for India) → **Enable**

### 1.4 Get Web App Config (for React .env)
1. Click **⚙️ gear icon** → **Project settings**
2. Scroll to **"Your apps"** → Click web icon **`</>`**
3. Register app → name it `authstack-web`
4. Copy the config values — you will need them in Step 2

### 1.5 Download Service Account Key (for Django)
1. Still in **⚙️ Project settings** → **Service accounts** tab
2. Click **"Generate new private key"** → **Generate key**
3. Rename the downloaded file to `serviceAccountKey.json`
4. Move it into `authstack/backend/serviceAccountKey.json`

>  Never commit this file. It is already in `.gitignore`.

---

## ⚙️ STEP 2 — Configure Environment Files

### Frontend `.env`
```bash
cd authstack/frontend
cp .env.example .env
```

Open `frontend/.env` and paste your Firebase values:
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-app.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
VITE_API_URL=http://localhost:8000/api
```

### Backend `.env`
```bash
cd authstack/backend
cp .env.example .env
```

The defaults work for development — just make sure `serviceAccountKey.json` is in the `backend/` folder:
```env
SECRET_KEY=django-insecure-change-this-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
FIREBASE_CREDENTIALS_PATH=serviceAccountKey.json
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

---

##  STEP 3 — Run Django Backend

```bash
cd authstack/backend

# Create virtual environment
python -m venv venv

# Activate — Windows:
venv\Scripts\activate

# Activate — Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start the server
python manage.py runserver
```

 Django running at **http://localhost:8000**

Test it:
```bash
curl http://localhost:8000/api/auth/health/
# → {"status": "ok", "service": "AuthStack Django API", "version": "1.0.0"}
```

---

##  STEP 4 — Create Test Users

```bash
# Still in backend/ with venv active
python seed_users.py
```

This script automatically creates 3 users in Firebase Auth and sets their roles in Firestore.

---

##  STEP 5 — Run React Frontend

Open a **new terminal**:

```bash
cd authstack/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

 React running at **http://localhost:5173**

---

##  STEP 6 — Test Login Credentials

Open **http://localhost:5173** and login with these accounts:

| Role | Email | Password | Dashboard |
|------|-------|----------|-----------|
| **Admin** | admin@yourcompany.com | Admin@123! | /dashboard/admin |
| **Manager** | manager@yourcompany.com | Manager@123! | /dashboard/manager |
| **Viewer** | viewer@yourcompany.com | Viewer@123! | /dashboard/viewer |

### What each role can do:
- **Admin** → Full access — user management, system settings, all reports
- **Manager** → Team management, reports, limited settings
- **Viewer** → Read-only access, shared reports only

---

##  How Authentication Works

```
1. User enters email + password in React Login form
         ↓
2. React calls Firebase signInWithEmailAndPassword()
         ↓
3. Firebase returns an ID Token (JWT, valid 1 hour)
         ↓
4. React POSTs token to Django: POST /api/auth/verify/
         ↓
5. Django verifies token with Firebase Admin SDK
         ↓
6. Django queries Firestore users/{uid} → gets role + name
         ↓
7. Django returns { uid, email, role, name } to React
         ↓
8. React saves user + role in AuthContext
         ↓
9. React Router navigates to /dashboard/{role}
         ↓
10. ProtectedRoute checks role → renders correct dashboard
```

---

##  API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/verify/` | Verify Firebase token, returns role |
| GET | `/api/auth/health/` | Health check |

---

##  Running Both Servers (Summary)

You need **two terminals** running simultaneously:

| Terminal | Folder | Command |
|----------|--------|---------|
| 1 — Backend | `authstack/backend` | `python manage.py runserver` |
| 2 — Frontend | `authstack/frontend` | `npm run dev` |

---

##  Firestore Security Rules (For Production)

Firebase Console → Firestore → Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if false;
    }
  }
}
```

> Django uses Admin SDK which bypasses client-side rules — browser cannot read roles directly.

---

##  Troubleshooting

| Problem | Fix |
|---------|-----|
| Blank screen | Check browser console (F12) for errors — usually `.env` is missing |
| `Invalid API Key` | Check `frontend/.env` Firebase config values |
| All users see same dashboard | Re-run `python seed_users.py` — Firestore `users` collection may be empty |
| `Token verification failed` | Make sure `serviceAccountKey.json` is in `backend/` folder |
| `CORS error` | Check `CORS_ALLOWED_ORIGINS` in `backend/.env` includes `http://localhost:5173` |
| `No module named firebase_admin` | Activate venv and run `pip install -r requirements.txt` |
| `Module not found: firebase` | Run `npm install` inside `frontend/` folder |
| Redirected to `/unauthorized` | Firestore `users/{uid}` doc missing — re-run `seed_users.py` |

---

##  Important Notes

- **Never share** `serviceAccountKey.json` or `.env` files publicly — they contain secret keys
- Both files are already in `.gitignore`
- Test mode Firestore rules expire after **30 days** — update rules before going to production
- Share `serviceAccountKey.json` with teammates securely (not via chat or email)
