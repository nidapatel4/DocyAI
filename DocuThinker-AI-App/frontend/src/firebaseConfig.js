// import { initializeApp } from "firebase/app";
// import { getStorage } from "firebase/storage";

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_PROJECT.appspot.com",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth , GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";  // ✅ import fixed
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBnZw-OuQWmq6-zm40FpNpHyvNoa9f7AYk",
  authDomain: "docuthinker-local.firebaseapp.com",
  projectId: "docuthinker-local",
  storageBucket: "docuthinker-local.firebasestorage.app",
  messagingSenderId: "675322036336",
  appId: "1:675322036336:web:8434a212e34f002895f4b5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Google Sign-In Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  client_id: process.env.REACT_APP_FIREBASE_CLIENT_ID
});
// Export storage instance
export const storage = getStorage(app);
export const auth = getAuth(app);       // For Firebase Authentication
export const db = getFirestore(app);    // For Firestore database
