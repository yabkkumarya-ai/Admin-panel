// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDsKRnmbVAJ5IcpzAENXLokIPOEWTXm92I",
  authDomain: "app-7c920.firebaseapp.com",
  databaseURL: "https://app-7c920-default-rtdb.firebaseio.com",
  projectId: "app-7c920",
  storageBucket: "app-7c920.firebasestorage.app",
  messagingSenderId: "798219784940",
  appId: "1:798219784940:web:c3a3d45c9bffcff86d0bc9",
  measurementId: "G-ETHL2Z68TX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };