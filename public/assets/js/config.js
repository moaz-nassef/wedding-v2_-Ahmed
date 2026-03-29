import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBAj9s9etnd_jtYLDWNmcKCTKIG0zsNE8I",
    authDomain: "wedding-invitation-ahmed.firebaseapp.com",
    projectId: "wedding-invitation-ahmed",
    storageBucket: "wedding-invitation-ahmed.firebasestorage.app",
    messagingSenderId: "137681353504",
    appId: "1:137681353504:web:0b9b8ec425688f834ef545"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
