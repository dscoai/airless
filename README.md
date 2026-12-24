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
6. Copy `.env.example` to `.env.local` and fill in the six `VITE_FIREBASE_*` values for local development.
7. Add those same six variables in Vercel → Project Settings → Environment Variables for the deployed site.
8. Publish `firebase/firestore.rules` in Firestore → Rules and `firebase/storage.rules` in Storage → Rules.
9. Restart the Vite development server after changing environment variables, then redeploy the Vercel project.

Do not commit `.env.local`. Firebase web configuration values identify your project; keep service-account private keys and admin credentials out of the browser app and GitHub.

New accounts are private by default. Public posts require the account owner to switch their profile to public. The signed-in feed query includes public posts and the current user’s own posts. Image uploads are limited to images up to 10 MB.

The Firebase modules now include Google/email authentication, private-by-default profile creation, profile updates, a public-feed subscription, post creation, and image upload helpers. The app switches to Firestore for signed-in users once Firebase is configured. Likes, follows, comments, private messaging, Stories, Clips and moderation still need their cloud services and security rules before they are production-ready.
