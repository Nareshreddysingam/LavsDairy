import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDgVGBNKgmDM3UjcNIGJ64xvoDfiWaZ9M4",
  authDomain: "lavsdairy-b9b4a.firebaseapp.com",
  projectId: "lavsdairy-b9b4a",
  storageBucket: "lavsdairy-b9b4a.appspot.com",
  messagingSenderId: "736564630059",
  appId: "1:736564630059:web:fa2471ad719c411f5e106e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);