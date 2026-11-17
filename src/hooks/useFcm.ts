import { useEffect } from "react";
import { onMessage, type MessagePayload } from "firebase/messaging";
import { getFirebaseMessaging } from "../utils/firebase";

export const useFCM = () => {
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const setupMessaging = async () => {
      const messaging = await getFirebaseMessaging();

      if (!messaging) return;

      unsubscribe = onMessage(messaging, (payload: MessagePayload) => {
        console.log("Foreground Notification:", payload);

        const title = payload.notification?.title || "LearnX";

        const body = payload.notification?.body || "";

        console.log(title, body);
      });
    };

    setupMessaging();

    return () => {
      unsubscribe?.();
    };
  }, []);
};