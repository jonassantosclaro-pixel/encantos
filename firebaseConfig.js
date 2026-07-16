// firebaseConfig.js
// Configuração do Firebase para a loja Encantos de Oyá

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDngF2REduV_dtx4s3ooG1XX-hDH6U9-Cs",
  authDomain: "gen-lang-client-0764078049.firebaseapp.com",
  projectId: "gen-lang-client-0764078049",
  storageBucket: "gen-lang-client-0764078049.firebasestorage.app",
  messagingSenderId: "774726434975",
  appId: "1:774726434975:web:a8b327afb3e2ca3ddee2aa"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = initializeFirestore(app, {
  databaseId: "ai-studio-14c63ff8-e69c-4658-bf4b-74dcdb1b3a49"
});

export default firebaseConfig;
