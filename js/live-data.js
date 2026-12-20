// Loads the courses, achievers and reviews managed in admin.html from Firestore
// and hands them to index.html (window.cscApply), live: changes appear without a reload.
import { app, db, COL, SITE_DOC, byOrder } from "./firebase.js";
import { collection, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";

isSupported().then(ok => { if (ok) getAnalytics(app); }).catch(() => {});

const state = { settings: undefined, courses: undefined, achievers: undefined, reviews: undefined };
let timer = 0;

function publish() {
  // wait until every listener has answered once, so the page re-renders a single time
  if (Object.values(state).some(v => v === undefined)) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    const s = state.settings || {};
    const data = { reviews: state.reviews || [] };
    if (s.coursesPublished && state.courses) data.courses = state.courses;
    if (s.achieversPublished && state.achievers) data.achievers = state.achievers;
    if (typeof window.cscApply === "function") window.cscApply(data);
  }, 30);
}

const clean = snap => snap.docs.map(d => { const { updatedAt, createdAt, ...rest } = d.data(); return { id: d.id, ...rest }; }).sort(byOrder);

function listen(key, ref, map) {
  onSnapshot(ref, snap => { state[key] = map(snap); publish(); }, err => {
    console.warn(`CSC: could not load ${key} from Firestore (${err.code}). Showing built-in data.`);
    state[key] = null; publish();
  });
}

listen("settings", doc(db, COL.settings, SITE_DOC), snap => (snap.exists() ? snap.data() : {}));
listen("courses", collection(db, COL.courses), clean);
listen("achievers", collection(db, COL.achievers), clean);
listen("reviews", collection(db, COL.reviews), clean);
