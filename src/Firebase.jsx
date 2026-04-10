// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAq3KV3LCLyk3QA6EPxNIPHb47-Q1HH7Cs",
  authDomain: "eventease-bf92e.firebaseapp.com",
  projectId: "eventease-bf92e",
  storageBucket: "eventease-bf92e.firebasestorage.app",
  messagingSenderId: "624465734575",
  appId: "1:624465734575:web:4a1109f49d435d5fd95d5a",
  measurementId: "G-CTWZB1XY26"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export const googleProvider = new GoogleAuthProvider();
