// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyACCwHwe-ArpCNaN4pya5ztihUTkNO4YrE",
  authDomain: "online-store-a70f8.firebaseapp.com",
  projectId: "online-store-a70f8",
  storageBucket: "online-store-a70f8.firebasestorage.app",
  messagingSenderId: "730541695817",
  appId: "1:730541695817:web:80e3adaf9866531c343098",
  measurementId: "G-7284EE3LFC",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
