import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Address } from '../types';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  addresses: Address[];
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, phone: string, pass: string) => boolean;
  logout: () => void;
  toggleAdminMode: () => void;
  setAdminDirectly: (status: boolean) => void;
  saveAddress: (address: Address) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  updateProfile: (data: Partial<User>) => void;
}

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-default-1',
    fullName: 'Sunil Kumar',
    phone: '7013901595',
    email: 'sunil.kumar@ysgorides.com',
    street: 'Station Road, Near Railway Gumti',
    landmark: 'Behind Kamtaul Post Office',
    city: 'Kamtaul',
    state: 'Bihar',
    pincode: '847304',
    isDefault: true,
  },
];

const DEFAULT_USER: User = {
  id: 'usr-demo-01',
  name: 'Sunil Kumar',
  email: 'sunil.kumar@ysgorides.com',
  phone: '7013901595',
  addresses: DEFAULT_ADDRESSES,
  role: 'customer',
  joinedDate: '2025-01-15',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ys_user_v1');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const saved = localStorage.getItem('ys_is_admin_v1');
    return saved === 'true';
  });

  const [addresses, setAddresses] = useState<Address[]>(() => {
    const saved = localStorage.getItem('ys_addresses_v1');
    return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('ys_user_v1', JSON.stringify(user));
    } else {
      localStorage.removeItem('ys_user_v1');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ys_is_admin_v1', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('ys_addresses_v1', JSON.stringify(addresses));
  }, [addresses]);

  const login = (email: string, _pass: string): boolean => {
    const loggedUser: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      phone: '7013901595',
      addresses: addresses,
      role: email.includes('admin') ? 'admin' : 'customer',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setUser(loggedUser);
    if (email.includes('admin')) {
      setIsAdmin(true);
    }
    return true;
  };

  const register = (name: string, email: string, phone: string, _pass: string): boolean => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      addresses: [],
      role: 'customer',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
  };

  const toggleAdminMode = () => {
    setIsAdmin((prev) => !prev);
  };

  const setAdminDirectly = (status: boolean) => {
    setIsAdmin(status);
  };

  const saveAddress = (addr: Address) => {
    setAddresses((prev) => {
      const existsIndex = prev.findIndex((a) => a.id === addr.id);
      if (existsIndex > -1) {
        const updated = [...prev];
        updated[existsIndex] = addr;
        return updated;
      }
      // If it's first or marked default
      if (addr.isDefault) {
        return [addr, ...prev.map((a) => ({ ...a, isDefault: false }))];
      }
      return [...prev, addr];
    });
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }))
    );
  };

  const updateProfile = (data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        addresses,
        login,
        register,
        logout,
        toggleAdminMode,
        setAdminDirectly,
        saveAddress,
        deleteAddress,
        setDefaultAddress,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
