export interface FuelPrice {
  id: string;
  type: string;
  price: number;
  lastUpdated: string;
}

export interface StationInfo {
  name: string;
  affiliation: string;
  address: string;
  phone: string;
  email: string;
  googleMapsUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}
