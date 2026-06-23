import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  onSnapshot
} from "firebase/firestore";
import { db, functions } from "../firebase";
import { httpsCallable } from "firebase/functions";
import type { Institute } from "../types";

const INSTITUTES_COLLECTION = "institutes";

export const getInstitutes = async (): Promise<Institute[]> => {
  const querySnapshot = await getDocs(collection(db, INSTITUTES_COLLECTION));
  return querySnapshot.docs.map(doc => ({
    ...doc.data(),
    id: doc.id // Use Firestore doc ID as the institute ID
  } as unknown as Institute));
};

export const subscribeToInstitutes = (callback: (institutes: Institute[]) => void) => {
  return onSnapshot(collection(db, INSTITUTES_COLLECTION), (snapshot) => {
    const institutes = snapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id 
    } as unknown as Institute));
    callback(institutes);
  });
};

export const addInstitute = async (institute: Omit<Institute, "id">) => {
  return await addDoc(collection(db, INSTITUTES_COLLECTION), institute);
};

export const updateInstituteStatus = async (id: string, status: string) => {
  const docRef = doc(db, INSTITUTES_COLLECTION, id);
  return await updateDoc(docRef, { status });
};

export const deleteInstitute = async (id: string) => {
  const docRef = doc(db, INSTITUTES_COLLECTION, id);
  return await deleteDoc(docRef);
};

// User Profile / Saves / Favorites

export const getUserProfile = async (uid: string) => {
  // const docRef = doc(db, "users", uid);
  const docSnap = await getDocs(collection(db, "users")); // Simple check for now
  // Note: properly we should use getDoc(docRef)
  return docSnap.docs.find(d => d.id === uid)?.data();
};

export const createUserProfile = async (uid: string, data: { name: string, email: string, role: string }) => {
  // const docRef = doc(db, "users", uid);
  await addDoc(collection(db, "users"), { ...data, uid, createdAt: new Date().toISOString() });
};

export const saveInstituteForUser = async (_userId: string, _instituteId: string) => {
  // const docRef = doc(db, "users", _userId);
  // Implementation for adding to saved list
};

// Cloud Function Calls
export const submitBooking = async (bookingData: any) => {
  const submitBookingFn = httpsCallable(functions, 'submitBooking');
  return await submitBookingFn(bookingData);
};

// Facility Management (Workers, Places, Routes)
export const subscribeToWorkers = (callback: (workers: any[]) => void) => {
  return onSnapshot(collection(db, "workers"), (snapshot) => {
    callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
};

export const subscribeToPlaces = (callback: (places: any[]) => void) => {
  return onSnapshot(collection(db, "places"), (snapshot) => {
    callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
};

export const subscribeToRoutes = (callback: (routes: any[]) => void) => {
  return onSnapshot(collection(db, "routes"), (snapshot) => {
    callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
};
