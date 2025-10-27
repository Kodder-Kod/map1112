import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyBBZanbGtKX4bdOQ1fc8z7W7Vd6NOPB_Zw",
  authDomain: "chisendpos001-84ecf.firebaseapp.com",
  databaseURL: "https://chisendpos001-84ecf-default-rtdb.firebaseio.com",
  projectId: "chisendpos001-84ecf",
  storageBucket: "chisendpos001-84ecf.firebasestorage.app",
  messagingSenderId: "391355513465",
  appId: "1:391355513465:web:2e02a22caa19cb2d2372a8",
  measurementId: "G-SQXCBFSL82"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


