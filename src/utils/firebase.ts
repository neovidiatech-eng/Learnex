import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBEcnhc1VeaZEZDczlTtkECOWBuMiVD84g",
  authDomain: "learnx-c9101.firebaseapp.com",
  projectId: "learnx-c9101",
  storageBucket: "learnx-c9101.firebasestorage.app",
  messagingSenderId: "1080044559161",
  appId: "1:1080044559161:web:b409daaffced3cb58866e8",
  measurementId: "G-FGGWNNQRM7",
};

const app = initializeApp(firebaseConfig);

export const analytics =
  typeof window !== "undefined" ? getAnalytics(app) : null;

export const getFirebaseMessaging = async () => {
  if (typeof window === "undefined") return null;

  const supported = await isSupported();

  return supported ? getMessaging(app) : null;
};

export default app;