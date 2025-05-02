'use client'

// UserContext.tsx
import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the types for the user data
interface User {
  _id: string;
  username: string;
  email: string;
  phone: string;
  profilePicture: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Define the context value type
interface UserContextType {
  userData: User | null;
  setUser: (user: User) => void;
  resetUser: () => void;
}

// Create the User Context
const UserContext = createContext<UserContextType | undefined>(undefined);

// Create a provider component
interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userData, setUserData] = useState<User | null>(null);

  // Function to set user data
  const setUser = (user: User) => {
    setUserData(user);
  };

  // Function to reset user data (e.g., when logging out)
  const resetUser = () => {
    setUserData(null);
  };

  return (
    <UserContext.Provider value={{ userData, setUser, resetUser }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use the UserContext
export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
