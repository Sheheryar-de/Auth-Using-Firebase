// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAPwXs9dOwGL5Q3IH3d9Bm3093l-TyuNKE",
  authDomain: "random-702.firebaseapp.com",
  projectId: "random-702",
  storageBucket: "random-702.appspot.com",
  messagingSenderId: "64818330353",
  appId: "1:64818330353:web:3bacc5a8120a399f7bc750",
  measurementId: "G-QBFTVETJ4L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);