# airless

A calmer corner of the internet. The first airless web app build.

## Stack
- React + TypeScript + Vite
- Firebase SDK (Authentication, Firestore and Storage foundations)
- Lucide icons
- Responsive CSS

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Current frontend
- Responsive desktop and mobile app shell
- Home feed with For you / Following / Latest filters
- Local post publishing, image preview, likes, replies and saved posts
- Explore topics and suggested people with follow toggles
- Clips, Messages, Notifications, Communities and Music sections
- Profile editing and accent customization
- Dark appearance setting
- Mobile swipe-up quick composer, double-tap to like, and configurable horizontal post actions
- Local demo data persists in this browser

## Firebase connection (next account setup step)
1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web App in Project settings and copy its Firebase configuration.
3. Enable Email/Password and Google in Authentication → Sign-in method.
4. Create a Cloud Firestore database.
5. Enable Storage.
6. Copy `.env.example` to `.env.local` and fill in the six `VITE_FIREBASE_*` values.
7. Publish the rules in `firebase/firestore.rules` from Firestore → Rules.
8. Restart the Vite development server after changing environment variables.

Do not commit `.env.local`. Firebase web configuration values identify your project; keep service-account private keys and admin credentials out of the browser app and GitHub.

The Firebase modules are ready for auth, feed subscriptions and post creation. The current UI remains in local preview mode until the Firebase project is configured and the live services are connected.
