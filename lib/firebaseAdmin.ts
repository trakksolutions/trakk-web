import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
if (!serviceAccountKey) {
  throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_KEY environment variable.");
}

let serviceAccount;
try {
  serviceAccount = JSON.parse(serviceAccountKey);
} catch (error) {
  throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY must be valid JSON.");
}

const adminApp = !getApps().length ? initializeApp({ credential: cert(serviceAccount) }) : getApps()[0];
export const db = getFirestore(adminApp);
