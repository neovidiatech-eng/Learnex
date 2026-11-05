importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyBEcnhc1VeaZEZDczlTtkECOWBuMiVD84g",
  authDomain: "learnx-c9101.firebaseapp.com",
  projectId: "learnx-c9101",
  storageBucket: "learnx-c9101.firebasestorage.app",
  messagingSenderId: "1080044559161",
  appId: "1:1080044559161:web:b409daaffced3cb58866e8",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle =
    payload.notification?.title || "LearnX";

  const notificationOptions = {
    body: payload.notification?.body || "",
    icon: "/favicon.ico",
    data: payload.data || {},
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("/")
  );
});