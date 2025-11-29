import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAuiVa4SizsXsuBlO8TWBvIe0jP_zRjS-c",
  authDomain: "login-23ac2.firebaseapp.com",
  projectId: "login-23ac2",
  storageBucket: "login-23ac2.firebasestorage.app",
  messagingSenderId: "44963061268",
  appId: "1:44963061268:web:79cf56263205615ee4d101",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);