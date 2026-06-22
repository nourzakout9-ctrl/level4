// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCe3Z71qBza1WZXd9NBY6Pobu69rgTzjDs",
  authDomain: "third-app-49981.firebaseapp.com",
  projectId: "third-app-49981",
  storageBucket: "third-app-49981.firebasestorage.app",
  messagingSenderId: "73238192843",
  appId: "1:73238192843:web:27a323bda43a1f845f714e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;