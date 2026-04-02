import { 
  mockAuth, 
  mockDb, 
  mockSignInWithPopup, 
  mockSignOut, 
  mockCollection, 
  mockDoc, 
  mockQuery, 
  mockOrderBy, 
  mockOnSnapshot, 
  mockAddDoc, 
  mockUpdateDoc, 
  mockDeleteDoc 
} from './mockFirebase';

export const auth = mockAuth;
export const db = mockDb;

// Export mock versions of Firestore functions
export const collection = mockCollection;
export const doc = mockDoc;
export const query = mockQuery;
export const orderBy = mockOrderBy;
export const onSnapshot = mockOnSnapshot;
export const addDoc = mockAddDoc;
export const updateDoc = mockUpdateDoc;
export const deleteDoc = mockDeleteDoc;

// Export mock versions of Auth functions
export const signInWithPopup = mockSignInWithPopup;
export const signOut = mockSignOut;
export class GoogleAuthProvider {}
