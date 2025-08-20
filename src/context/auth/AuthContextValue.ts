import type { User, LoginCredentials, RegisterCredentials, UserPurchase } from "../../types/auth";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  logout: () => void;
  addUserReservation: (purchase: Omit<UserPurchase, 'purchaseDate'>) => void;
  markAsWatched: (userId: string, projectionId: string, projectionTime: string) => void;
  hasUserWatchedProjection: (userId: string, projectionId: string) => boolean;
  getUserPurchases: (userId: string) => UserPurchase[];
  cancelReservation: (userId: string, projectionId: string, projectionTime: string) => void;
}
