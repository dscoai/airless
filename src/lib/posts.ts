import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, where, or, type Unsubscribe } from "firebase/firestore";
import { db } from "./firebase";

export type CloudPostInput = {
  text: string;
  authorUid: string;
  authorName: string;
  authorHandle: string;
  audience: "Everyone" | "Followers" | "Close friends";
  imageUrl?: string;
};

export function subscribeToPublicFeed(uid: string, onPosts: (posts: Array<Record<string, unknown>>) => void, onError?: (error: Error) => void): Unsubscribe {
  if (!db) throw new Error("Firebase is not configured yet.");
  const feedQuery = query(collection(db, "posts"), or(where("audience", "==", "Everyone"), where("authorUid", "==", uid)), orderBy("createdAt", "desc"));
  return onSnapshot(feedQuery, snapshot => {
    onPosts(snapshot.docs.map(item => ({ id: item.id, ...item.data() })));
  }, error => onError?.(error));
}

export async function createCloudPost(post: CloudPostInput) {
  if (!db) throw new Error("Firebase is not configured yet.");
  return addDoc(collection(db, "posts"), { ...post, createdAt: serverTimestamp(), likeCount: 0, replyCount: 0 });
}