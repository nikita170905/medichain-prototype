import { create } from 'zustand';
import { generateMockData, makeFakeAddress } from '../utils/mockBlockchain';

const useAppStore = create((set, get) => ({
  // Authentication
  user: null,
  isAuthenticated: false,
  showBlockchainModal: false,
  
  // Simple user database for validation
  users: [
    { email: 'patient@medichain.com', password: 'password123', role: 'Patient', name: 'John Patient' },
    { email: 'doctor@medichain.com', password: 'password123', role: 'Doctor', name: 'Dr. Sarah Smith' },
    { email: 'insurance@medichain.com', password: 'password123', role: 'Insurance', name: 'Health Insurance Co.' },
    { email: 'admin@medichain.com', password: 'password123', role: 'Admin', name: 'System Admin' }
  ],

  // Data
  mockData: generateMockData({ patients: 15, claims: 8 }),
  
  // UI State
  sidebarOpen: false,
  activePage: 'dashboard',
  selectedPatient: null,
  showPatientModal: false,

  // Actions
  login: (email, password) => {
    const { users } = get();
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData = {
        ...foundUser,
        id: Math.random().toString(36).substr(2, 9),
        blockchainId: foundUser.role === 'Patient' ? makeFakeAddress() : null,
        isAuthenticated: true
      };
      
      set({ 
        user: userData, 
        isAuthenticated: true,
        showBlockchainModal: !!userData.blockchainId 
      });
      return { success: true, user: userData };
    } else {
      return { success: false, error: 'Invalid email or password' };
    }
  },

  signup: (userData) => {
    const { users } = get();
    const existingUser = users.find(u => u.email === userData.email);
    
    if (existingUser) {
      return { success: false, error: 'User already exists with this email' };
    }
    
    const newUser = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      blockchainId: makeFakeAddress(),
      isAuthenticated: true
    };
    
    set({ 
      users: [...users, newUser],
      user: newUser, 
      isAuthenticated: true,
      showBlockchainModal: true 
    });
    
    return { success: true, user: newUser };
  },

  logout: () => set({ 
    user: null, 
    isAuthenticated: false,
    showBlockchainModal: false,
    selectedPatient: null,
    showPatientModal: false
  }),

  closeBlockchainModal: () => set({ showBlockchainModal: false }),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  setActivePage: (page) => set({ activePage: page }),

  selectPatient: (patient) => set({ 
    selectedPatient: patient, 
    showPatientModal: true 
  }),

  closePatientModal: () => set({ 
    selectedPatient: null, 
    showPatientModal: false 
  }),

  // Getters
  getPatients: () => get().mockData.patients,
  getClaims: () => get().mockData.claims,
  getStatistics: () => get().mockData.statistics,
}));

export default useAppStore;
