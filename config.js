import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyAiKL8AAG8sXx2a_4gkbX3YoRP4TnLZHGk",
  authDomain: "chisendpos00.firebaseapp.com",
  databaseURL: "https://chisendpos00-default-rtdb.firebaseio.com",
  projectId: "chisendpos00",
  storageBucket: "chisendpos00.firebasestorage.app",
  messagingSenderId: "713319456962",
  appId: "1:713319456962:web:09deaae80a6f195fda5b5b",
  measurementId: "G-Z21N5ZRMVD"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


