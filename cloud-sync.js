// =====================================================
//  CLOUD-SYNC.JS — Cross-Device Watch Progress Sync
//  Syncs localStorage watch checkmarks across PC & Mobile
//  using Firebase Authentication (Google) & Cloud Firestore.
//  Include right before </body> on every HTML page:
//    <script type="module" src="cloud-sync.js"></script>
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC5mKeC6DAy-Tj8KBubCRi2srI8tN9WOps",
  authDomain: "marvel-hub-70ba8.firebaseapp.com",
  projectId: "marvel-hub-70ba8",
  storageBucket: "marvel-hub-70ba8.firebasestorage.app",
  messagingSenderId: "393772707689",
  appId: "1:393772707689:web:a612ee6af8d8c443b957f8",
  measurementId: "G-5YGMT34THE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// Handle mobile redirect sign-in result if popup fell back to redirect
getRedirectResult(auth).catch(err => console.warn("Auth redirect note:", err.message));

// -----------------------------------------------------
// Floating Account Sync Pill (Top-Left to keep bottom
// corners free for Theme Switcher & Search/Top buttons)
// -----------------------------------------------------
const styleEl = document.createElement("style");
styleEl.textContent = `
  .mh-sync-pill {
    position: fixed;
    top: 18px;
    left: 18px;
    right: auto;
    bottom: auto;
    z-index: 90;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(18, 18, 26, 0.94);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #f4f4f6;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
    cursor: pointer;
    user-select: none;
  }
  .mh-sync-pill:hover {
    border-color: #e62429;
  }
  .mh-sync-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #888;
  }
  .mh-sync-dot.online {
    background: #22c55e;
    box-shadow: 0 0 8px rgba(34, 197, 94, 0.8);
  }
  .mh-sync-avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    object-fit: cover;
  }
  @media (max-width: 600px) {
    .mh-sync-pill {
      top: 14px;
      left: 12px;
      padding: 7px 12px;
      font-size: 12px;
    }
  }
`;
document.head.appendChild(styleEl);

const pill = document.createElement("button");
pill.type = "button";
pill.className = "mh-sync-pill";
pill.innerHTML = `<span class="mh-sync-dot"></span><span>Sign In to Sync</span>`;
document.body.appendChild(pill);

let currentUser = null;
let unsubscribeSnapshot = null;
let isApplyingRemoteUpdate = false;
let syncTimer = null;

function updatePillUI(user) {
  if (!user) {
    pill.innerHTML = `<span class="mh-sync-dot"></span><span>Sign In to Sync</span>`;
    pill.title = "Sign in with Google to sync watched movies & episodes across PC and Mobile";
    return;
  }
  const firstName = (user.displayName || user.email || "Synced").split(" ")[0];
  const avatarHtml = user.photoURL
    ? `<img class="mh-sync-avatar" src="${user.photoURL}" alt="">`
    : `<span class="mh-sync-dot online"></span>`;
  pill.innerHTML = `${avatarHtml}<span>${firstName} • Synced</span>`;
  pill.title = `Signed in as ${user.email} (Click to Sign Out)`;
}

pill.addEventListener("click", async () => {
  if (currentUser) {
    if (confirm(`Sign out of ${currentUser.email}?`)) {
      await signOut(auth);
    }
    return;
  }
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    if (err.code === "auth/popup-blocked" || err.code === "auth/cancelled-popup-request") {
      await signInWithRedirect(auth, provider);
    } else {
      alert("Sign-in error: " + err.message);
    }
  }
});

// -----------------------------------------------------
// Read & Write Watch-Progress localStorage Keys
// -----------------------------------------------------
function getLocalProgressSnapshot() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (key.startsWith("firebase:")) continue;
    data[key] = localStorage.getItem(key);
  }
  return data;
}

function applyRemoteProgress(remoteData) {
  if (!remoteData || typeof remoteData !== "object") return;
  let changed = false;
  isApplyingRemoteUpdate = true;
  try {
    for (const [key, val] of Object.entries(remoteData)) {
      if (key.startsWith("firebase:")) continue;
      if (localStorage.getItem(key) !== val) {
        if (val === null || val === undefined) {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, String(val));
        }
        changed = true;
      }
    }
  } finally {
    isApplyingRemoteUpdate = false;
  }

  if (changed) {
    window.dispatchEvent(new Event("storage"));
    if (typeof window.render === "function") window.render();
    if (typeof window.renderCards === "function") window.renderCards();
    if (typeof window.updateStats === "function") window.updateStats();
  }
}

async function pushLocalToCloud(user) {
  if (!user || isApplyingRemoteUpdate) return;
  const userDocRef = doc(db, "users", user.uid, "sync", "watchProgress");
  await setDoc(
    userDocRef,
    {
      storage: getLocalProgressSnapshot(),
      updatedAt: Date.now()
    },
    { merge: true }
  );
}

const origSetItem = localStorage.setItem.bind(localStorage);
const origRemoveItem = localStorage.removeItem.bind(localStorage);

localStorage.setItem = function (key, value) {
  origSetItem(key, value);
  if (currentUser && !isApplyingRemoteUpdate && !String(key).startsWith("firebase:")) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => pushLocalToCloud(currentUser), 300);
  }
};

localStorage.removeItem = function (key) {
  origRemoveItem(key);
  if (currentUser && !isApplyingRemoteUpdate && !String(key).startsWith("firebase:")) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => pushLocalToCloud(currentUser), 300);
  }
};

// -----------------------------------------------------
// Auth Listener: Merge Local + Cloud & Live-Sync
// -----------------------------------------------------
onAuthStateChanged(auth, async user => {
  currentUser = user;
  updatePillUI(user);

  if (unsubscribeSnapshot) {
    unsubscribeSnapshot();
    unsubscribeSnapshot = null;
  }

  if (!user) return;

  const userDocRef = doc(db, "users", user.uid, "sync", "watchProgress");

  const snap = await getDoc(userDocRef);
  const localData = getLocalProgressSnapshot();
  const remoteData = snap.exists() ? snap.data().storage || {} : {};
  const merged = { ...remoteData, ...localData };

  applyRemoteProgress(merged);
  await setDoc(userDocRef, { storage: merged, updatedAt: Date.now() }, { merge: true });

  unsubscribeSnapshot = onSnapshot(userDocRef, docSnap => {
    if (!docSnap.exists()) return;
    const incoming = docSnap.data().storage || {};
    applyRemoteProgress(incoming);
  });
});
