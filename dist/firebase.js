import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";

const app = initializeApp({
  apiKey: "AIzaSyDE-cHjP5Gnb3994bE50Mk2MVwYvuu0LM8",
  authDomain: "shimlacypher-00001.firebaseapp.com",
  projectId: "shimlacypher-00001",
  storageBucket: "shimlacypher-00001.firebasestorage.app",
  messagingSenderId: "449574265807",
  appId: "1:449574265807:web:0d5d1e88873b4fba6d68ba",
  measurementId: "G-VZ6W77EMQ0"
});

if (await isSupported()) {
  getAnalytics(app);
}
