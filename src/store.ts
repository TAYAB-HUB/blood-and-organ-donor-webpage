import { create } from 'zustand';

export type UserType = 'donor' | 'requester';
export type DonationType = 'blood' | 'organ';

export interface User {
  id: string;
  name: string;
  type: UserType;
  donationType: DonationType;
  group?: string; // Blood group or Organ type
  location: string;
  contact: string;
  status: 'available' | 'busy';
}

interface AppState {
  users: User[];
  addUser: (user: User) => void;
  searchUsers: (type: DonationType, group: string, location: string) => User[];
}

export const useAppStore = create<AppState>((set, get) => ({
  users: [
    { id: '1', name: 'John Doe', type: 'donor', donationType: 'blood', group: 'A+', location: 'New York', contact: '123-456-7890', status: 'available' },
    { id: '2', name: 'Jane Smith', type: 'donor', donationType: 'blood', group: 'O-', location: 'Los Angeles', contact: '987-654-3210', status: 'available' },
    { id: '3', name: 'Bob Wilson', type: 'donor', donationType: 'organ', group: 'Kidney', location: 'Chicago', contact: '555-0199', status: 'available' },
    { id: '4', name: 'Sarah Johnson', type: 'donor', donationType: 'blood', group: 'B+', location: 'Houston', contact: '555-0234', status: 'available' },
    { id: '5', name: 'Michael Chen', type: 'donor', donationType: 'blood', group: 'AB+', location: 'New York', contact: '555-0567', status: 'available' },
    { id: '6', name: 'Emily Davis', type: 'donor', donationType: 'organ', group: 'Liver', location: 'Boston', contact: '555-0891', status: 'available' },
    { id: '7', name: 'David Martinez', type: 'donor', donationType: 'blood', group: 'O+', location: 'Chicago', contact: '555-0345', status: 'available' },
    { id: '8', name: 'Lisa Anderson', type: 'donor', donationType: 'blood', group: 'A-', location: 'San Francisco', contact: '555-0678', status: 'available' },
    { id: '9', name: 'James Taylor', type: 'donor', donationType: 'organ', group: 'Cornea', location: 'Dallas', contact: '555-0912', status: 'available' },
    { id: '10', name: 'Rachel Green', type: 'donor', donationType: 'blood', group: 'B-', location: 'Los Angeles', contact: '555-0147', status: 'available' },
    { id: '11', name: 'Chris Patel', type: 'donor', donationType: 'organ', group: 'Heart', location: 'New York', contact: '555-0258', status: 'available' },
    { id: '12', name: 'Amanda White', type: 'donor', donationType: 'blood', group: 'AB-', location: 'Miami', contact: '555-0369', status: 'available' },
  ],
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
  searchUsers: (type, group, location) => {
    return get().users.filter(u => 
      u.type === 'donor' && 
      u.donationType === type && 
      (group === '' || u.group === group) &&
      (location === '' || u.location.toLowerCase().includes(location.toLowerCase()))
    );
  }
}));
