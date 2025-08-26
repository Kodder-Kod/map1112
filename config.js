import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyAs22g4uSUOuVt99XWPUgYMYZMrpb8c1cw",
  authDomain: "chisendpos001-8ea75.firebaseapp.com",
  databaseURL: "https://chisendpos001-8ea75-default-rtdb.firebaseio.com",
  projectId: "chisendpos001-8ea75",
  storageBucket: "chisendpos001-8ea75.firebasestorage.app",
  messagingSenderId: "315151836027",
  appId: "1:315151836027:web:fe8a0e77dfd5d27a1813de",
  measurementId: "G-0S9B17MK4G"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


