/* Connexion par nom d'utilisateur + mot de passe, et sauvegarde de la progression
   et des post-its sur le compte (Firebase Auth + Firestore, offre gratuite).
   Le site garde ses données dans localStorage ; ce module recopie les clés
   « fiche-… » et « hub-… » vers le document Firestore users/{uid}. */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  updateProfile, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, deleteField, serverTimestamp,
  collection, addDoc, updateDoc, deleteDoc, onSnapshot, query, where }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { createGate, isStudentEmail, SAM_ACCOUNT, syncProfile, getProfile } from "./connexion.js?v=2";

const DOMAIN = "fiches-ieseg.example.com";      // adresse fictive : aucun e-mail n'est jamais envoyé
const ADMIN = "mat";                              // compte administrateur (doit correspondre aux règles Firestore)
const SYNCED = /^(fiche-|hub-)/;
const $ = s => document.querySelector(s);
let uid = null, ref = null, pending = {}, timer = null, saving = false, auth = null;

/* ---------- Écran de connexion commun (connexion.js, identique dans les 5 dépôts) ---------- */
const LOGO = document.querySelector("#gate-logo-src") ? document.querySelector("#gate-logo-src").innerHTML : "";
const gateUI = createGate({
  el: document.getElementById("gate"),
  app: { key: "adm", name: "Admifreeble", eyebrow: "Révisions", logo: LOGO,
    sub: "Connecte-toi pour retrouver ta progression et tes post-its sur tous tes appareils." },
  api: {
    signIn: (e, p) => signInWithEmailAndPassword(auth, e, p),
    createUser: async (e, p) => (await createUserWithEmailAndPassword(auth, e, p)).user,
    setName: (u, n) => updateProfile(u, { displayName: n }),
    resetPassword: e => sendPasswordResetEmail(auth, e),
    signOut: () => signOut(auth)
  }
});
function showGate(state, text) {
  document.documentElement.classList.add("locked");
  gateUI.show(state, text);                      // loading | form | error
}
document.querySelectorAll(".acct-link").forEach(a => a.href = SAM_ACCOUNT + "#mes-parents");

/* ---------- Démarrage ---------- */
const cfg = window.FIREBASE_CONFIG;
if (!cfg || !cfg.apiKey || String(cfg.apiKey).startsWith("COLLE")) {
  showGate("error", "Le site n'est pas encore relié à Firebase : remplis le fichier firebase-config.js (voir le guide).");
} else {
  const app = initializeApp(cfg);
  auth = getAuth(app); const db = getFirestore(app);

  onAuthStateChanged(auth, async user => {
    if (!user) {
      uid = ref = null; pending = {};
      clearLocal();
      showGate("form", "");
      return;
    }
    /* Compte parent : il n'a pas de progression ; on l'envoie vers son espace parent */
    if (!isStudentEmail(user.email)) {
      uid = ref = null; pending = {}; clearLocal();
      document.documentElement.classList.add("locked");
      gateUI.parent(user);
      return;
    }
    showGate("loading", "Chargement de ta progression…");
    try {
      ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);
      const data = (snap.exists() && snap.data().data) || {};
      clearLocal();
      for (const k in data) if (SYNCED.test(k) && typeof data[k] === "string") rawSet.call(localStorage, k, data[k]);
      if (!snap.exists()) await setDoc(ref, { name: user.email.split("@")[0], created: serverTimestamp(), data: {} });
      uid = user.uid;
      const name = user.email.split("@")[0];
      document.querySelectorAll(".acct-name").forEach(el => el.textContent = name);
      document.documentElement.classList.remove("locked");
      gateUI.show("off");
      /* Accès aux données partagées (annonces, calendrier, tickets) pour extras.js */
      /* Profil commun : créé s'il manque ; rôle « moderateur » donné depuis le panel admin du site SAM */
      await syncProfile(user);
      const prof = await Promise.race([getProfile(user), new Promise(r => setTimeout(() => r(null), 2500))]);
      const roles = (prof && Array.isArray(prof.roles)) ? prof.roles : [];
      window.FB = { db, uid: user.uid, name, isAdmin: name === ADMIN, isMod: name === ADMIN || roles.includes("moderateur"),
        fs: { collection, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, onSnapshot, query, where } };
      window.__extrasStart && window.__extrasStart();
      window.__appStart && window.__appStart();
    } catch (err) {
      showGate("error", "Impossible de charger ta progression (" + (err.code || err.message) + "). Vérifie ta connexion puis recharge la page.");
    }
  });

  document.addEventListener("click", async e => {
    if (!e.target.closest(".acct-out")) return;
    await flush();
    await signOut(auth);
    location.replace(location.pathname);
  });
}

/* ---------- Synchronisation localStorage → compte ---------- */
const rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
function clearLocal() {
  try { Object.keys(localStorage).filter(k => SYNCED.test(k)).forEach(k => rawRemove.call(localStorage, k)); } catch (e) {}
}
function queue(k, v) {
  if (!uid || !SYNCED.test(k)) return;
  pending[k] = v;
  clearTimeout(timer); timer = setTimeout(flush, 1200);
}
Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === localStorage) queue(k, String(v)); };
Storage.prototype.removeItem = function (k) { rawRemove.call(this, k); if (this === localStorage) queue(k, null); };

async function flush() {
  clearTimeout(timer); timer = null;
  if (saving) { timer = setTimeout(flush, 800); return; }
  if (!ref || !Object.keys(pending).length) return;
  const batch = pending; pending = {}; saving = true;
  const data = {};
  for (const k in batch) data[k] = batch[k] === null ? deleteField() : batch[k];
  try { await setDoc(ref, { data, updated: serverTimestamp() }, { merge: true }); setSync("ok"); }
  catch (e) { pending = Object.assign(batch, pending); setSync("err"); timer = setTimeout(flush, 5000); }
  finally { saving = false; if (Object.keys(pending).length && !timer) timer = setTimeout(flush, 1200); }
}
function setSync(s) {
  document.querySelectorAll(".acct-sync").forEach(el => {
    el.textContent = s === "err" ? "Hors ligne : nouvel essai…" : "Progression enregistrée sur ton compte";
    el.classList.toggle("bad", s === "err");
  });
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
window.addEventListener("pagehide", flush);
