// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCknSDC4k77o5F6CerXGpNXg969baJGTHE",
  authDomain: "cloud-attendance-system-cdb43.firebaseapp.com",
  projectId: "cloud-attendance-system-cdb43",
  storageBucket: "cloud-attendance-system-cdb43.firebasestorage.app",
  messagingSenderId: "468287768436",
  appId: "1:468287768436:web:79643edb6d9bb5e9578e21",
  measurementId: "G-09J7E61E38"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
