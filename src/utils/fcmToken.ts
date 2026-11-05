import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "./firebase";

export const getFCMToken = async (): Promise<string | null> => {
  try {
    if (!("Notification" in window)) {
      console.log("Notifications are not supported");
      return null;
    }

    const messaging = await getFirebaseMessaging();

    if (!messaging) {
      console.log("Firebase Messaging is not supported");
      return null;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      console.log("Notification permission denied");
      return null;
    }

    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js"
    );

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    console.log("FCM Token:", token);

    return token || null;
  } catch (error) {
    console.error("Error getting FCM token:", error);
    return null;
  }
};