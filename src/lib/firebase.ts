import { getFirestore } from "firebase/firestore";
import { app } from "./firebase-app";

export { app, initializeAnalytics } from "./firebase-app";
export const db = getFirestore(app);
