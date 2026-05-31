import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signOut,
  sendPasswordResetEmail,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  updateProfile,
  onAuthStateChanged,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";
import type { User } from "@/types/user";

const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

// Convert Firebase User to App User
export async function mapFirebaseUser(fbUser: FirebaseUser): Promise<User> {
  const userDoc = await getDoc(doc(db, "users", fbUser.uid));
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  // Create new user profile
  const newUser: User = {
    id: fbUser.uid,
    fullName: fbUser.displayName || "Traveler",
    email: fbUser.email || "",
    phone: fbUser.phoneNumber || undefined,
    avatar: fbUser.photoURL || undefined,
    bio: "",
    location: "",
    isVerified: fbUser.emailVerified,
    createdAt: new Date(),
  };
  await setDoc(doc(db, "users", fbUser.uid), {
    ...newUser,
    createdAt: serverTimestamp(),
  });
  return newUser;
}

// Email/Password Register
export async function registerWithEmail(email: string, password: string, fullName: string) {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(result.user, { displayName: fullName });
  return mapFirebaseUser(result.user);
}

// Email/Password Login
export async function loginWithEmail(email: string, password: string) {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return mapFirebaseUser(result.user);
}

// Google Sign In
export async function signInWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  return mapFirebaseUser(result.user);
}

// Facebook Sign In
export async function signInWithFacebook() {
  const result = await signInWithPopup(auth, facebookProvider);
  return mapFirebaseUser(result.user);
}

// Phone Auth
export async function sendPhoneOTP(phoneNumber: string, recaptchaContainer: string) {
  const recaptchaVerifier = new RecaptchaVerifier(auth, recaptchaContainer, {
    size: "invisible",
  });
  const confirmation = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
  return confirmation;
}

// Password Reset
export async function resetPassword(email: string) {
  await sendPasswordResetEmail(auth, email);
}

// Logout
export async function logout() {
  await signOut(auth);
}

// Auth State Listener
export function onAuthChange(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(auth, callback);
}
