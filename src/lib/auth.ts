import { GoogleAuthProvider, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile, type User } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

function requireAuth() {
  if (!auth) throw new Error("Firebase is not configured yet. Add your VITE_FIREBASE values first.");
  return auth;
}

async function ensureUserProfile(user: User) {
  if (!db) return;
  const profileRef = doc(db, "users", user.uid);
  const existing = await getDoc(profileRef);
  if (existing.exists()) return;
  const fallbackName = user.displayName || user.email?.split("@")[0] || "airless user";
  await setDoc(profileRef, {
    uid: user.uid,
    displayName: fallbackName,
    handle: "user_" + user.uid.slice(0, 7).toLowerCase(),
    photoURL: user.photoURL || null,
    bio: "",
    accountVisibility: "private",
    discoverable: false,
    role: "user",
    createdAt: serverTimestamp()
  });
}

export function watchUser(callback: (user: User | null) => void) {
  return onAuthStateChanged(requireAuth(), callback);
}

export async function signInWithGoogle() {
  const credential = await signInWithPopup(requireAuth(), new GoogleAuthProvider());
  await ensureUserProfile(credential.user);
  return credential;
}

export async function signInWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(requireAuth(), email, password);
  await ensureUserProfile(credential.user);
  return credential;
}

export async function registerWithEmail(name: string, email: string, password: string) {
  const credential = await createUserWithEmailAndPassword(requireAuth(), email, password);
  await updateProfile(credential.user, { displayName: name });
  await ensureUserProfile(credential.user);
  return credential;
}

export async function signOutUser() {
  return signOut(requireAuth());
}