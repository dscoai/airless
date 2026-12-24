import { getDownloadURL, ref, uploadBytes, type UploadMetadata } from "firebase/storage";
import { storage } from "./firebase";

export async function uploadPostImage(file: File, userUid: string) {
  if (!storage) throw new Error("Firebase Storage is not configured yet.");
  if (!file.type.startsWith("image/")) throw new Error("Only image uploads are supported here.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Images must be 10 MB or smaller.");
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const fileRef = ref(storage, `post-images/${userUid}/${Date.now()}-${safeName}`);
  const metadata: UploadMetadata = { contentType: file.type, customMetadata: { ownerUid: userUid } };
  const result = await uploadBytes(fileRef, file, metadata);
  return getDownloadURL(result.ref);
}