// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRp6b8ubairONIskYfSwpftzrDP__7owk",
  authDomain: "third-app-d312b.firebaseapp.com",
  projectId: "third-app-d312b",
  storageBucket: "third-app-d312b.firebasestorage.app",
  messagingSenderId: "974267825868",
  appId: "1:974267825868:web:67ca6c9b113b7cf3620c69"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const db = getFirestore(app);