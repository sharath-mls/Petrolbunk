import { FuelPrice, Service, ContactSubmission, StationInfo } from './types';

// Mock data
const INITIAL_FUEL_PRICES: FuelPrice[] = [
  { id: '1', type: 'Petrol', price: 102.45, lastUpdated: new Date().toISOString() },
  { id: '2', type: 'Diesel', price: 94.20, lastUpdated: new Date().toISOString() },
  { id: '3', type: 'Power Petrol', price: 108.10, lastUpdated: new Date().toISOString() },
  { id: '4', type: 'EV Charging', price: 15.00, lastUpdated: new Date().toISOString() }
];

const INITIAL_SERVICES: Service[] = [
  { id: '1', title: 'Premium Fuel', description: 'High-octane petrol and low-sulfur diesel for better engine health.', icon: 'Fuel' },
  { id: '2', title: 'EV Charging', description: 'Fast DC charging stations for all electric vehicles.', icon: 'Zap' },
  { id: '3', title: 'Air & Nitrogen', description: 'Free digital air filling and premium nitrogen for tires.', icon: 'Wind' }
];

const INITIAL_STATION_INFO: StationInfo = {
  name: 'FuelFlow Petrol Bunk',
  affiliation: 'Indian Oil Corporation',
  address: 'Main Highway, Sector 45, City, State 110001',
  phone: '+91 98765 43210',
  email: 'info@fuelflow.com'
};

// Local Storage Helpers
const getLocalData = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const setLocalData = <T>(key: string, data: T) => {
  localStorage.setItem(key, JSON.stringify(data));
  window.dispatchEvent(new Event('storage-update'));
};

// Mock Auth
export const mockAuth = {
  currentUser: null as any,
  onAuthStateChanged: (callback: (user: any) => void) => {
    const user = getLocalData('mock-user', null);
    callback(user);
    const listener = () => callback(getLocalData('mock-user', null));
    window.addEventListener('storage-update', listener);
    return () => window.removeEventListener('storage-update', listener);
  }
};

export const mockSignInWithPopup = async (auth: any, provider: any) => {
  const user = {
    uid: 'mock-admin-uid',
    email: 'sharath@metromindz.com',
    displayName: 'Admin User',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  };
  setLocalData('mock-user', user);
  return { user };
};

export const mockSignOut = async (auth: any) => {
  setLocalData('mock-user', null);
};

// Mock Firestore
export const mockDb = {};

export const mockCollection = (db: any, path: string) => ({ path });
export const mockDoc = (db: any, ...args: any[]) => {
  if (args.length === 2) {
    return { path: args[0], id: args[1] };
  }
  return { path: args[0], id: args[1] }; // Simplified
};

export const mockQuery = (collection: any, ...constraints: any[]) => collection;
export const mockOrderBy = (field: string, direction?: string) => ({ field, direction });

export const mockOnSnapshot = (ref: any, onNext: any, onError?: any) => {
  const update = () => {
    try {
      let data: any[] = [];
      if (ref.path === 'fuelPrices') {
        data = getLocalData('mock-fuelPrices', INITIAL_FUEL_PRICES);
      } else if (ref.path === 'services') {
        data = getLocalData('mock-services', INITIAL_SERVICES);
      } else if (ref.path === 'contactSubmissions') {
        data = getLocalData('mock-contactSubmissions', []);
      } else if (ref.path === 'stationInfo') {
        const info = getLocalData('mock-stationInfo', INITIAL_STATION_INFO);
        onNext({
          exists: () => true,
          data: () => info
        });
        return;
      }

      onNext({
        docs: data.map(item => ({
          id: item.id,
          data: () => item
        }))
      });
    } catch (err) {
      if (onError) onError(err);
    }
  };

  update();
  window.addEventListener('storage-update', update);
  return () => window.removeEventListener('storage-update', update);
};

export const mockAddDoc = async (ref: any, data: any) => {
  const key = `mock-${ref.path}`;
  const current = getLocalData<any[]>(key, []);
  const newItem = { id: Math.random().toString(36).substr(2, 9), ...data };
  setLocalData(key, [...current, newItem]);
  return { id: newItem.id };
};

export const mockUpdateDoc = async (ref: any, data: any) => {
  const key = `mock-${ref.path}`;
  if (ref.id) {
    const current = getLocalData<any[]>(key, []);
    const updated = current.map(item => item.id === ref.id ? { ...item, ...data } : item);
    setLocalData(key, updated);
  } else {
    // For single docs like stationInfo
    const current = getLocalData(key, {});
    setLocalData(key, { ...current, ...data });
  }
};

export const mockDeleteDoc = async (ref: any) => {
  const key = `mock-${ref.path}`;
  const current = getLocalData<any[]>(key, []);
  const updated = current.filter(item => item.id !== ref.id);
  setLocalData(key, updated);
};
