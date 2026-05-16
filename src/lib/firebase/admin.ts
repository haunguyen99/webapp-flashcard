import { cert, getApp, getApps, initializeApp, type ServiceAccount } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

function getServiceAccount(): ServiceAccount | undefined {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return undefined;
  }

  return { projectId, clientEmail, privateKey };
}

export function createFirebaseAdmin() {
  if (!getApps().length) {
    const serviceAccount = getServiceAccount();

    if (!serviceAccount) {
      throw new Error("Missing Firebase admin env vars.");
    }

    initializeApp({
      credential: cert(serviceAccount),
    });
  }

  return getApp();
}

export function getFirebaseAdminAuth() {
  createFirebaseAdmin();
  return getAuth();
}
