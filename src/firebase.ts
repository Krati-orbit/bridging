import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

// TODO: Replace with your actual Firebase project configuration
// You can find this in your Firebase Console: Project Settings -> General -> Your apps
const firebaseConfig = {
  apiKey: "AIzaSyBV1aeIBpF7BJWEwSMmMKpW439guT8ygxg",
  authDomain: "bridging-b.firebaseapp.com",
  projectId: "bridging-b",
  storageBucket: "bridging-b.firebasestorage.app",
  messagingSenderId: "223894136862",
  appId: "1:223894136862:web:3c6811fbe4a8bc76dce60f"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const functions = getFunctions(app);
export default app;
