// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-humanizer-ace11.firebaseapp.com",
  projectId: "ai-humanizer-ace11",
  storageBucket: "ai-humanizer-ace11.firebasestorage.app",
  messagingSenderId: "439615092442",
  appId: "1:439615092442:web:04197959075d6028c097e3",
  measurementId: "G-1DE1SF22E3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const provider = new GoogleAuthProvider();
export const auth = getAuth(app);


export default { auth, provider }





