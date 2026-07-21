import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQ08Ldyc9-oiIdKuefwCQ1o-m2gznSJFQ",
  authDomain: "trakk-web.firebaseapp.com",
  projectId: "trakk-web",
  storageBucket: "trakk-web.firebasestorage.app",
  messagingSenderId: "664422864529",
  appId: "1:664422864529:web:9b0ebf5524dd832f511130",
  measurementId: "G-Y6V4RE3S6Y",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
