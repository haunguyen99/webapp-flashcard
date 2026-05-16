import { Firestore, getFirestore, Timestamp } from "firebase-admin/firestore";
import { createFirebaseAdmin } from "./admin";

export function getAdminFirestore(): Firestore {
  createFirebaseAdmin();
  return getFirestore();
}

export function nowTimestamp() {
  return Timestamp.now();
}
