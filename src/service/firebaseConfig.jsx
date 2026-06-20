// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDhBQ4tJRfbZoKUdraJjm5VPawW8Gy-o9I",
  authDomain: "ai-trip-planner-4693b.firebaseapp.com",
  projectId: "ai-trip-planner-4693b",
  storageBucket: "ai-trip-planner-4693b.firebasestorage.app",
  messagingSenderId: "658592138610",
  appId: "1:658592138610:web:dcbef373c9fdb254b8c9eb",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);