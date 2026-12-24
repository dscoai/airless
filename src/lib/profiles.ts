import { doc, onSnapshot, updateDoc, type Unsubscribe } from "firebase/firestore";
import { db } from "./firebase";

export type AccountProfile = {
  displayName?: string;
  handle?: string;
  bio?: string;
  accountVisibility?: "public" | "private";
  discoverable?: boolean;
};

export function watchProfile(uid: string, callback: (profile: AccountProfile) => void): Unsubscribe {
  if (!db) throw new Error("Firebase is not configured yet.");
  return onSnapshot(doc(db, "users", uid), snapshot => callback((snapshot.data() || {}) as AccountProfile));
}

export async function updateAccountProfile(uid: string, changes: AccountProfile) {
  if (!db) throw new Error("Firebase is not configured yet.");
  return updateDoc(doc(db, "users", uid), changes);
}