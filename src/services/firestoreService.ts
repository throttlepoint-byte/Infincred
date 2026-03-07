import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  orderBy,
  onSnapshot,
  setDoc,
  getDoc,
  Timestamp
} from "firebase/firestore";
import { db } from "../lib/firebase";

// Collection Names
const LOANS_COLLECTION = "loans";
const USERS_COLLECTION = "users";
const SETTINGS_COLLECTION = "settings";

// --- Loan Operations ---

export const applyForLoan = async (userId: string, loanData: any) => {
  if (!db) return null;
  try {
    const docRef = await addDoc(collection(db, LOANS_COLLECTION), {
      ...loanData,
      userId,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error applying for loan:", error);
    return null;
  }
};

export const getUserLoans = (userId: string, callback: (loans: any[]) => void) => {
  if (!db) {
    callback([]);
    return () => {};
  }
  const q = query(
    collection(db, LOANS_COLLECTION), 
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snapshot) => {
    const loans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(loans);
  });
};

export const getAllLoans = (callback: (loans: any[]) => void) => {
  if (!db) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, LOANS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const loans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(loans);
  });
};

export const updateLoanStatus = async (loanId: string, status: string) => {
  if (!db) return;
  try {
    const loanRef = doc(db, LOANS_COLLECTION, loanId);
    await updateDoc(loanRef, { status });
  } catch (error) {
    console.error("Error updating loan status:", error);
  }
};

export const deleteLoan = async (loanId: string) => {
  if (!db) return;
  try {
    await deleteDoc(doc(db, LOANS_COLLECTION, loanId));
  } catch (error) {
    console.error("Error deleting loan:", error);
  }
};

// --- User Operations ---

export const syncUser = async (userData: any) => {
  if (!db || !userData.uid) return;
  try {
    const userRef = doc(db, USERS_COLLECTION, userData.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        ...userData,
        createdAt: Timestamp.now(),
        lastLogin: Timestamp.now(),
      });
    } else {
      await updateDoc(userRef, {
        lastLogin: Timestamp.now(),
        ...userData
      });
    }
  } catch (error) {
    console.error("Error syncing user:", error);
  }
};

export const getUser = async (uid: string): Promise<any> => {
  if (!db) return null;
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return { id: userSnap.id, ...userSnap.data() };
    }
  } catch (error) {
    console.error("Error getting user:", error);
  }
  return null;
};

export const getAllUsers = (callback: (users: any[]) => void) => {
  if (!db) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, USERS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(users);
  });
};

export const deleteUser = async (userId: string) => {
  if (!db) return;
  try {
    await deleteDoc(doc(db, USERS_COLLECTION, userId));
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

export const updateUserDetails = async (userId: string, data: any) => {
  if (!db) return;
  try {
    const userRef = doc(db, USERS_COLLECTION, userId);
    await updateDoc(userRef, data);
  } catch (error) {
    console.error("Error updating user details:", error);
  }
};

// --- Settings Operations ---

export const getSettings = async () => {
  if (!db) return null;
  try {
    const settingsRef = doc(db, SETTINGS_COLLECTION, "platform");
    const settingsSnap = await getDoc(settingsRef);
    if (settingsSnap.exists()) {
      return settingsSnap.data();
    }
  } catch (error: any) {
    // Handle offline or connectivity errors gracefully
    if (error.code === 'unavailable' || error.message?.includes('offline')) {
      console.warn("Firestore is offline. Using local defaults for settings.");
    } else {
      console.error("Error getting settings:", error);
    }
  }
  return null;
};

export const subscribeToSettings = (callback: (settings: any) => void) => {
  if (!db) return () => {};
  const settingsRef = doc(db, SETTINGS_COLLECTION, "platform");
  return onSnapshot(settingsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.data());
    }
  }, (error) => {
    console.warn("Settings subscription error (likely offline):", error.message);
  });
};

export const updateSettings = async (settings: any) => {
  if (!db) return;
  try {
    const settingsRef = doc(db, SETTINGS_COLLECTION, "platform");
    await setDoc(settingsRef, settings, { merge: true });
  } catch (error) {
    console.error("Error updating settings:", error);
  }
};
