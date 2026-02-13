// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBBwfUgLpb8BJyt_ow-K60r_4jXA9dTEGc",
    authDomain: "aaibamis.firebaseapp.com",
    projectId: "aaibamis",
    storageBucket: "aaibamis.firebasestorage.app",
    messagingSenderId: "949317441314",
    appId: "1:949317441314:web:b6209c0dd7bbabb9a0777b",
    measurementId: "G-QDEXLL7QJ0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);