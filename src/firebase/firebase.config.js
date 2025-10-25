import { initializeApp } from "firebase/app";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_APP_AUTH_apiKey,
  authDomain: import.meta.env.VITE_APP_AUTH_authDomain,
  projectId: import.meta.env.VITE_APP_AUTH_projectId,
  storageBucket: import.meta.env.VITE_APP_AUTH_storageBucket,
  messagingSenderId: import.meta.env.VITE_APP_AUTH_messagingSenderId,
  appId: import.meta.env.VITE_APP_AUTH_appId,
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
