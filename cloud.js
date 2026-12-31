// Google sign-in and the shared Firestore database.
// This config only identifies the project. Access is controlled by firestore.rules.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut as authSignOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  clearIndexedDbPersistence, collection, deleteField, doc, getDocFromServer, initializeFirestore, onSnapshot,
  persistentLocalCache, persistentMultipleTabManager, setDoc, terminate,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyCAOGDFcYTk7D8fL3cld5ZzEapB723R1JY",
  authDomain: "swas-calendar.firebaseapp.com",
  projectId: "swas-calendar",
  storageBucket: "swas-calendar.firebasestorage.app",
  messagingSenderId: "996128295195",
  appId: "1:996128295195:web:994249c608a4deaedb6bbe",
});
const auth = getAuth(app);
// The local cache keeps ticks made without a signal and sends them later.
const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });

const ME = "swas-me"; // which person this Google account is, remembered so the app can open offline
const denied = (e) => e.code === "permission-denied";
function remembered(uid) {
  try { const me = JSON.parse(localStorage.getItem(ME)); return me && me.uid === uid ? me.person : null; } catch { return null; }
}
function remember(value) {
  try { if (value) localStorage.setItem(ME, JSON.stringify(value)); else localStorage.removeItem(ME); } catch { /* asked again next time */ }
}

// The rules let each account read only its own "me" document, so no email addresses are needed in this public code.
async function whoAmI(people) {
  for (const person of people) {
    try { await getDocFromServer(doc(db, "me", person)); return person; } catch (e) { if (!denied(e)) throw e; }
  }
  return null;
}

/* people: the person ids. starting(id): the first document for someone who has none yet.
   onState("signedOut" | "loading" | "denied" | "offline", email)
   onData({ docs, me, email, pending }) on every change, from this device or another. */
export function connect({ people, starting, onState, onData, onError }) {
  let stop = () => {};
  onAuthStateChanged(auth, async (user) => {
    stop();
    stop = () => {};
    if (!user) return onState("signedOut");
    const email = user.email;
    onState("loading", email);
    let me = remembered(user.uid);
    if (!me) {
      try { me = await whoAmI(people); } catch { me = undefined; }
      if (auth.currentUser !== user) return;
      if (!me) return onState(me === null ? "denied" : "offline", email);
      remember({ uid: user.uid, person: me });
    }
    stop = onSnapshot(collection(db, "ticks"), { includeMetadataChanges: true }, (snap) => {
      const docs = Object.fromEntries(snap.docs.map((d) => [d.id, d.data()]));
      const missing = people.filter((p) => !docs[p]);
      if (!missing.length) return onData({ docs, me, email, pending: snap.metadata.hasPendingWrites });
      if (snap.metadata.fromCache) return onState("offline", email);
      missing.forEach((p) => setDoc(doc(db, "ticks", p), starting(p), { merge: true }).catch(onError));
    }, (e) => {
      if (denied(e)) remember(null);
      onState(denied(e) ? "denied" : "offline", email);
    });
  });
}

export function signIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return signInWithPopup(auth, provider);
}

// Also clears this device's copy of the data.
export async function signOut() {
  remember(null);
  await authSignOut(auth);
  try { await terminate(db); await clearIndexedDbPersistence(db); } catch { /* still open in another tab */ }
  location.reload();
}

// day: the date it was done, or null to untick.
export const saveTick = (person, key, day) => setDoc(doc(db, "ticks", person), { done: { [key]: day || deleteField() } }, { merge: true });
export const saveCity = (person, city) => setDoc(doc(db, "ticks", person), { city }, { merge: true });
