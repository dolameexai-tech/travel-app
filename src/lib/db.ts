import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Booking } from "@/types/booking";

// ===== USERS =====
export async function getUserProfile(uid: string) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

export async function updateUserProfile(uid: string, data: Record<string, unknown>) {
  await updateDoc(doc(db, "users", uid), { ...data, updatedAt: serverTimestamp() });
}

// ===== BOOKINGS =====
export async function createBooking(booking: Omit<Booking, "id" | "createdAt">) {
  const ref = doc(collection(db, "bookings"));
  await setDoc(ref, {
    ...booking,
    id: ref.id,
    status: "confirmed",
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getUserBookings(userId: string) {
  const q = query(
    collection(db, "bookings"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(20)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as Booking);
}

export async function cancelBooking(bookingId: string) {
  await updateDoc(doc(db, "bookings", bookingId), {
    status: "cancelled",
    cancelledAt: serverTimestamp(),
  });
}

// ===== FAVORITES =====
export async function addFavorite(userId: string, hotelId: string) {
  await setDoc(doc(db, "favorites", `${userId}_${hotelId}`), {
    userId,
    hotelId,
    createdAt: serverTimestamp(),
  });
}

export async function removeFavorite(userId: string, hotelId: string) {
  await deleteDoc(doc(db, "favorites", `${userId}_${hotelId}`));
}

export async function getUserFavorites(userId: string) {
  const q = query(collection(db, "favorites"), where("userId", "==", userId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data().hotelId as string);
}
