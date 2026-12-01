# FAST JALNA — Free AI Business Video Campaign

FAST JALNA is a free promotional video campaign initiative designed for local shops, manufacturers, artisans, and service providers in Jalna, Maharashtra. This repository contains the complete public application portal and secure administrator dashboard.

## Features

1. **Public Application Portal**:
   - Local business owners can submit details (Business Name, Owner, Phone, Category, Address, Description).
   - Multi-image upload for shop front and product photos.
   - Automatic tracking reference code generation (e.g. `FJ-8492`).
   - Application status checker so owners can track their review and video production progress anytime.
   - Showcase gallery of approved and completed promotional videos.

2. **Secure Admin Dashboard**:
   - Separate administrator interface (not linked from the public website).
   - Admin authentication via Firebase Auth (with fallback mock mode for instant evaluation).
   - Full application management: search, filter by status, view uploaded photo galleries, update status (`Pending`, `Approved`, `In Production`, `Completed`, `Rejected`), attach video URLs, and add internal notes.

3. **Backend & Security**:
   - Powered by Firebase Firestore and Firebase Storage.
   - Robust localStorage fallback mode so the app works seamlessly out-of-the-box without requiring initial cloud provisioning.
   - Role-based authorization rules template.

---

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Installation
```bash
npm install
```

### 3. Running Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 4. Accessing the Admin Dashboard
To access the administrator interface, click the **Admin Portal** button in the top navigation bar or navigate to `/#admin`.

---

## Firebase Setup

To connect a live Firebase project:
1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Enable **Firestore Database** and **Firebase Storage**.
3. Enable **Authentication** (Email/Password).
4. Copy your web app config credentials into `.env`:
   ```env
   VITE_FIREBASE_API_KEY="your-api-key"
   VITE_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="your-project-id"
   VITE_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
   VITE_FIREBASE_APP_ID="your-app-id"
   ```

---

## Firestore & Storage Security Rules

### `firestore.rules`
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /fast_jalna_applications/{appId} {
      allow read: if true;
      allow create: if request.resource.data.businessName is string
                    && request.resource.data.phone is string;
      allow update, delete: if request.auth != null;
    }
  }
}
```

### `storage.rules`
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /business_photos/{allPaths=**} {
      allow read: if true;
      allow write: if request.resource.size < 10 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```
