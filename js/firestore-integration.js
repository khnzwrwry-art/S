// firestore-integration.js
// Replaces the claude.use('db') calls (progress tracking + community feed)
// with real Firebase Firestore, using the same Firebase project as auth.js.
//
// Requires: Firestore enabled in the Firebase console (Build -> Firestore Database),
// and firestore.rules deployed (firebase deploy --only firestore:rules).

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  deleteField,
  collection,
  collectionGroup,
  addDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { auth } from "./auth.js"; // reuse the initialized app's auth instance

// NOTE: getFirestore() needs the same `app` object auth.js created.
// Easiest fix: in auth.js, add `export { app };` next to `export { auth };`
// then import it here as: import { app } from "./auth.js";
import { app } from "./auth.js";
const db = getFirestore(app);

/* ---------------- Subscription (written only by the server) ---------------- */

// Calls cb(sub|null) now and every time the subscription changes. Returns an unsubscribe function.
export function watchSubscription(cb) {
  const user = auth.currentUser;
  if (!user) { cb(null); return function () {}; }
  return onSnapshot(
    doc(db, "subscriptions", user.uid),
    (snap) => cb(snap.exists() ? snap.data() : null),
    () => cb(null)
  );
}

/* ---------------- Progress tracking ---------------- */

// Save progress: { businessId: [stepIndex, stepIndex, ...] }
export async function saveProgress(progress) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(
    doc(db, "users", user.uid),
    { progress, updatedAt: Date.now() },
    { merge: true }
  );
}

// Load this user's saved progress (returns {} if none yet)
export async function loadProgress() {
  const user = auth.currentUser;
  if (!user) return {};
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) return {};
  return snap.data().progress || {};
}

/* ---------------- Last activity + streak ---------------- */

// Record the most recently touched business/chapter, and update the daily streak.
// A day "counts" once per calendar day (UTC date string), the first time this is called that day.
export async function recordActivity({ businessId, chapterId, chapterTitle }) {
  const user = auth.currentUser;
  if (!user) return;
  const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const existing = snap.exists() ? snap.data() : {};
  const lastActiveDate = existing.lastActiveDate || null;
  let streakCount = existing.streakCount || 0;
  if (lastActiveDate !== today) {
    if (lastActiveDate) {
      const oneDayMs = 24 * 60 * 60 * 1000;
      const gapDays = Math.round(
        (new Date(today + "T00:00:00Z") - new Date(lastActiveDate + "T00:00:00Z")) / oneDayMs
      );
      streakCount = gapDays === 1 ? streakCount + 1 : 1;
    } else {
      streakCount = 1;
    }
  }
  const lastActivity = { businessId, chapterId, chapterTitle, at: Date.now() };
  await setDoc(
    ref,
    { lastActivity, lastActiveDate: today, streakCount },
    { merge: true }
  );
  return { lastActivity, streakCount, lastActiveDate: today };
}

export async function loadActivity() {
  const user = auth.currentUser;
  if (!user) return null;
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    lastActivity: data.lastActivity || null,
    streakCount: data.streakCount || 0,
    lastActiveDate: data.lastActiveDate || null,
  };
}

/* ---------------- Daily reminder preference (no sending logic yet — storage only) ---------------- */

export async function saveReminderPref(enabled) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, "users", user.uid), { dailyReminder: !!enabled }, { merge: true });
}

export async function loadReminderPref() {
  const user = auth.currentUser;
  if (!user) return false;
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) return false;
  return !!snap.data().dailyReminder;
}

/* ---------------- Checklist, blocked people, hidden posts (all in users/{uid}) ---------------- */

export async function loadExtras() {
  const user = auth.currentUser;
  if (!user) return {};
  const snap = await getDoc(doc(db, "users", user.uid));
  const d = snap.exists() ? snap.data() : {};
  return { todos: d.todos || [], blockedUsers: d.blockedUsers || {}, hiddenPosts: d.hiddenPosts || [] };
}

// field: "todos" | "blockedUsers" | "hiddenPosts". Replaces the whole field (a plain merge would
// never remove a key from the blockedUsers map).
export async function saveExtra(field, value) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, "users", user.uid), { [field]: value }, { mergeFields: [field] });
}

/* ---------------- Reports ---------------- */

// One report per person per post or reply. Read them in the Firebase console: Firestore > reports.
// firestore.rules checks that text and authorId match the real post, so a report can't be faked.
export async function reportContent({ postId, replyId, authorId, text, reason }) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");
  await setDoc(doc(db, "reports", user.uid + "_" + (replyId || postId)), {
    reporterId: user.uid,
    postId,
    replyId: replyId || null,
    authorId,
    text,
    reason,
    createdAt: serverTimestamp(),
  });
}

/* ---------------- Terms agreement (replaces the old agreement doc) ---------------- */

export async function saveAgreement(record) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, "users", user.uid), { agreement: record }, { merge: true });
}

export async function loadAgreement() {
  const user = auth.currentUser;
  if (!user) return null;
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) return null;
  return snap.data().agreement || null;
}

/* ---------------- Community feed ---------------- */

// Timestamps are written with serverTimestamp() (required by firestore.rules: createdAt must
// equal request.time) so a client can never spoof a post or reply's creation time. That means
// reading them back needs converting to plain milliseconds for display (timeAgo() etc.) — and,
// for an instant after posting, Firestore's local cache may briefly report the pending server
// timestamp as null before the round trip resolves, which toMillis() below passes through as null.
function toMillis(v) {
  if (v == null) return null;
  if (typeof v === "number") return v; // older documents written before this change
  if (typeof v.toMillis === "function") return v.toMillis();
  return null;
}

// Post a new update to the feed
export async function postToFeed({ businessId, milestone, text }) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");
  await addDoc(collection(db, "posts"), {
    authorId: user.uid,
    authorName: window.safeDisplayName(user.displayName), // js/profanity.js
    businessId,
    milestone,
    text,
    cheers: {},
    createdAt: serverTimestamp(),
  });
}

// Live-subscribe to the latest 100 feed posts. Call the returned function to unsubscribe.
export function watchFeed(callback) {
  const q = query(collection(db, "posts"), orderBy("createdAt", "desc"), limit(100));
  return onSnapshot(q, (snap) => {
    const posts = snap.docs.map((d) => ({ _id: d.id, ...d.data(), createdAt: toMillis(d.data().createdAt) }));
    callback(posts);
  });
}

// Toggle a "cheer" (like) on a post from the current user
export async function toggleCheer(postId, currentCheers) {
  const user = auth.currentUser;
  if (!user) return;
  const ref = doc(db, "posts", postId);
  if (currentCheers && currentCheers[user.uid]) {
    await updateDoc(ref, { [`cheers.${user.uid}`]: deleteField() });
  } else {
    await updateDoc(ref, { [`cheers.${user.uid}`]: true });
  }
}

// Only the post's own author may edit or delete it (also enforced by firestore.rules).
export async function editPost(postId, { text, milestone }) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");
  await updateDoc(doc(db, "posts", postId), { text, milestone });
}

export async function deletePost(postId) {
  const user = auth.currentUser;
  if (!user) return;
  await deleteDoc(doc(db, "posts", postId));
}

/* ---------------- Replies (posts/{postId}/replies) ---------------- */

export async function postReply(postId, text) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");
  await addDoc(collection(db, "posts", postId, "replies"), {
    authorId: user.uid,
    authorName: window.safeDisplayName(user.displayName),
    text,
    createdAt: serverTimestamp(),
  });
}

// Live-subscribe to a post's replies, oldest first. Call the returned function to unsubscribe.
export function watchReplies(postId, callback) {
  const q = query(collection(db, "posts", postId, "replies"), orderBy("createdAt", "asc"));
  return onSnapshot(q, (snap) => {
    const replies = snap.docs.map((d) => ({ _id: d.id, ...d.data(), createdAt: toMillis(d.data().createdAt) }));
    callback(replies);
  });
}

// Only the reply's own author may delete it (also enforced by firestore.rules).
export async function deleteReply(postId, replyId) {
  const user = auth.currentUser;
  if (!user) return;
  await deleteDoc(doc(db, "posts", postId, "replies", replyId));
}

/* ---------------- Account deletion + data export ---------------- */
// Client-side only (no Cloud Functions). Deletes every document this user
// owns directly: their own feed posts, their own replies (wherever posted —
// found via a collection-group query, since replies live in subcollections
// under each post), and their users/{uid} doc. Leaderboard entries are
// deleted separately, by deleteAllMyLeaderboardEntries() in
// leaderboard-integration.js, which owns that collection.
//
// Scope note: this only removes documents the deleted user themselves
// authored. A reply someone else left on this user's now-deleted post is
// left in place (the rules only ever let a user delete their own reply) —
// a Cloud Function would be needed to cascade further, which this app
// deliberately doesn't use.
//
// Safe to call more than once (e.g. after a retry) — each step just finds
// and deletes whatever still matches, so an already-empty step is a no-op.
// Split into two functions (posts / replies) so a failure in the delete-account
// flow can report exactly which one was rejected, instead of lumping both
// under one generic step.
// Tags a delete failure with which exact document and authorId it was
// looking at, so a permission denial here is diagnosable from the UI alone
// instead of needing a browser console.
async function deleteDocTagged(ref, authorId) {
  try {
    await deleteDoc(ref);
  } catch (e) {
    throw new Error(
      (e && e.message ? e.message : String(e)) + " [doc=" + ref.path + ", authorId=" + authorId + "]"
    );
  }
}

export async function deleteMyPosts() {
  const user = auth.currentUser;
  if (!user) return;
  const postsSnap = await getDocs(query(collection(db, "posts"), where("authorId", "==", user.uid)));
  for (const d of postsSnap.docs) await deleteDocTagged(d.ref, d.data().authorId);
}

export async function deleteMyReplies() {
  const user = auth.currentUser;
  if (!user) return;
  const repliesSnap = await getDocs(query(collectionGroup(db, "replies"), where("authorId", "==", user.uid)));
  for (const d of repliesSnap.docs) await deleteDocTagged(d.ref, d.data().authorId);
}

export async function deleteMyReports() {
  const user = auth.currentUser;
  if (!user) return;
  const snap = await getDocs(query(collection(db, "reports"), where("reporterId", "==", user.uid)));
  for (const d of snap.docs) await deleteDocTagged(d.ref, d.data().reporterId);
}

export async function deleteMyUserDoc() {
  const user = auth.currentUser;
  if (!user) return;
  await deleteDoc(doc(db, "users", user.uid));
}

// Gathers everything Firestore holds for this user into one plain object,
// for the "Download my data" button. Read-only — never deletes anything.
export async function exportMyData() {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");
  const userSnap = await getDoc(doc(db, "users", user.uid));
  const postsSnap = await getDocs(query(collection(db, "posts"), where("authorId", "==", user.uid)));
  const repliesSnap = await getDocs(query(collectionGroup(db, "replies"), where("authorId", "==", user.uid)));
  const reportsSnap = await getDocs(query(collection(db, "reports"), where("reporterId", "==", user.uid)));
  return {
    exportedAt: new Date().toISOString(),
    account: {
      uid: user.uid,
      displayName: user.displayName || null,
      email: user.email || null,
    },
    profile: userSnap.exists() ? userSnap.data() : null,
    posts: postsSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    replies: repliesSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    reports: reportsSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
  };
}

export { db };

/* ---------------- Wiring notes for Claude Code ----------------
Replace in logic.js:
  - `saveProgress()` / the local `progress` object -> call saveProgress(progress) after every change,
    and call loadProgress() once right after sign-in to populate the `progress` variable before renderHome().
  - `checkAuthAndEnter()`'s agreement check -> use loadAgreement()/saveAgreement() instead of the
    old db.doc('data/users/.../agreement') calls.
  - `initFeed()`, `renderFeedList()`, `submitPost()`, `cheer()` -> replace their bodies with
    watchFeed(), postToFeed(), and toggleCheer() from this file.
------------------------------------------------------------------ */
