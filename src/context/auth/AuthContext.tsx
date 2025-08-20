import React, { useState, useEffect } from "react";
import type { AuthContextValue } from "./AuthContextValue";
import type { User, LoginCredentials, RegisterCredentials, UserPurchase } from "../../types/auth";
import { AuthContext } from "./AuthContextDeclaration";

// Mock users data
const MOCK_USERS: User[] = [
  {
    id: "1",
    email: "user@example.com",
    phone: "0611234567",
    firstName: "Ostoja",
    lastName: "Sredojevic"
  }
];

// Mock passwords
const MOCK_PASSWORDS = {
  "user@example.com": "password123",
};

// Mock user reservations
const MOCK_USER_PURCHASES: UserPurchase[] = [
  {
    userId: "1",
    projectionId: "1",
    projectionTime: "2025-01-15T18:00:00",
    quantity: 2,
    purchaseDate: "2025-01-10T10:00:00",
    status: "odgledano"
  },
  {
    userId: "1",
    projectionId: "2",
    projectionTime: "2025-01-20T17:00:00",
    quantity: 1,
    purchaseDate: "2025-01-08T14:00:00",
    status: "odgledano"
  },
  {
    userId: "1",
    projectionId: "3",
    projectionTime: "2025-01-19T20:00:00",
    quantity: 1,
    purchaseDate: "2025-01-09T12:00:00",
    status: "rezervisano"
  }
];

const AUTH_KEY = "auth-data";
const PURCHASES_KEY = "user-purchases";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const data = localStorage.getItem(AUTH_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  });

  const [userPurchases, setUserPurchases] = useState<UserPurchase[]>(() => {
    try {
      const data = localStorage.getItem(PURCHASES_KEY);
      return data ? JSON.parse(data) : MOCK_USER_PURCHASES;
    } catch {
      return MOCK_USER_PURCHASES;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  const isAuthenticated = !!user;

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(PURCHASES_KEY, JSON.stringify(userPurchases));
  }, [userPurchases]);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockPassword = MOCK_PASSWORDS[credentials.email as keyof typeof MOCK_PASSWORDS];
    
    if (mockPassword && mockPassword === credentials.password) {
      const foundUser = MOCK_USERS.find(u => u.email === credentials.email);
      if (foundUser) {
        setUser(foundUser);
        setIsLoading(false);
        return true;
      }
    }
    
    setIsLoading(false);
    return false;
  };

  const register = async (credentials: RegisterCredentials): Promise<boolean> => {
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (MOCK_USERS.find(u => u.email === credentials.email)) {
      setIsLoading(false);
      return false;
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      email: credentials.email,
      phone: credentials.phone,
      firstName: credentials.firstName,
      lastName: credentials.lastName
    };
    
    MOCK_USERS.push(newUser);
    MOCK_PASSWORDS[credentials.email as keyof typeof MOCK_PASSWORDS] = credentials.password;
    
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const addUserReservation = (purchase: Omit<UserPurchase, 'purchaseDate'>) => {
    const newPurchase: UserPurchase = {
      ...purchase,
      purchaseDate: new Date().toISOString()
    };
    setUserPurchases(prev => [...prev, newPurchase]);
  };

  const markAsWatched = (userId: string, projectionId: string, projectionTime: string) => {
    setUserPurchases(prev => 
      prev.map(purchase => 
        purchase.userId === userId && 
        purchase.projectionId === projectionId && 
        purchase.projectionTime === projectionTime
          ? { ...purchase, status: 'odgledano' as const }
          : purchase
      )
    );
  };

  const hasUserWatchedProjection = (userId: string, projectionId: string): boolean => {
    return userPurchases.some(purchase => 
      purchase.userId === userId && 
      purchase.projectionId === projectionId && 
      purchase.status === 'odgledano'
    );
  };

  const getUserPurchases = (userId: string): UserPurchase[] => {
    return userPurchases.filter(purchase => purchase.userId === userId);
  };

  const cancelReservation = (userId: string, projectionId: string, projectionTime: string) => {
    setUserPurchases(prev => 
      prev.map(purchase => 
        purchase.userId === userId && 
        purchase.projectionId === projectionId && 
        purchase.projectionTime === projectionTime &&
        purchase.status === 'rezervisano'
          ? { ...purchase, status: 'otkazano' as const }
          : purchase
      )
    );
  };

  const value: AuthContextValue = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    addUserReservation,
    markAsWatched,
    hasUserWatchedProjection,
    getUserPurchases,
    cancelReservation
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};