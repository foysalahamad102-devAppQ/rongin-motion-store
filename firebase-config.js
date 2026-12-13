// Rongin Motion স্টোর — Firebase config
// আসল প্রজেক্টের config বসানো হয়েছে (2026-12-13)।
// এই web config পাসওয়ার্ড নয়; আসল নিরাপত্তা firestore.rules Publish করলে আসে।
export const firebaseConfig = {
  apiKey: "AIzaSyBmHegtSHhC5USUK78XCcmMzX6V9tsxpHc",
  authDomain: "rongin-motion-store.firebaseapp.com",
  projectId: "rongin-motion-store",
  storageBucket: "rongin-motion-store.firebasestorage.app",
  messagingSenderId: "710424768817",
  appId: "1:710424768817:web:08a30112e03351a6f80010"
};

// শুধু এই জিমেইল অ্যাডমিন (firestore.rules-এও একই ইমেইল আছে)
export const ADMIN_EMAIL = "foysalahamad102@gmail.com";

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// ভিজিট ও ক্লিক ট্র্যাকিং (অ্যাডমিন প্যানেলের অ্যানালিটিক্সে দেখা যায়)
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const sid = localStorage.sid || (localStorage.sid = crypto.randomUUID());
export function track(type, extra = {}) {
  const u = auth.currentUser;
  addDoc(collection(db, "events"), {
    type, sid, ts: Date.now(), path: location.pathname,
    uid: u ? u.uid : null, email: u ? u.email : null,
    pid: extra.pid || null, title: extra.title || null
  }).catch(() => {});
}
