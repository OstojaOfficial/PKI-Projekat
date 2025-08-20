export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  phone: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface UserPurchase {
  userId: string;
  projectionId: string;
  projectionTime: string;
  quantity: number;
  purchaseDate: string;
  status: 'rezervisano' | 'odgledano' | 'otkazano';
}
