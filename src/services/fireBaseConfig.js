import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZyoUrNe1uGHxIEpop21mVxDt3tXLqUEA",
  authDomain: "expideaxai.firebaseapp.com",
  projectId: "expideaxai",
  storageBucket: "expideaxai.appspot.com", // fixed
  messagingSenderId: "305599219513",
  appId: "1:305599219513:web:1192d01ce3fbefa46c4ae8",
  measurementId: "G-C6FNC8D412"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// const analytics = getAnalytics(app); // Optional