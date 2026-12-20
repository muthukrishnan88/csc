// Firebase setup shared by the website (js/live-data.js) and the admin panel (admin.html).
// The web config is public by design: access is controlled by the Firestore rules in firestore.rules.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBWxENRmUAPONB9Br45fwTJcGC4AB5LTNc",
  authDomain: "csc-e140d.firebaseapp.com",
  projectId: "csc-e140d",
  storageBucket: "csc-e140d.firebasestorage.app",
  messagingSenderId: "97744904108",
  appId: "1:97744904108:web:e92b0341be574a24b82409",
  measurementId: "G-NKHN3C3DD7"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Firestore collections used by the site
export const COL = { courses: "courses", achievers: "achievers", reviews: "reviews", settings: "settings" };
// settings/site holds { coursesPublished, achieversPublished }: until the admin publishes a list,
// the website keeps showing the built-in data from js/site-data.js
export const SITE_DOC = "site";

export const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0) || String(a.name || a.code || "").localeCompare(String(b.name || b.code || ""));
