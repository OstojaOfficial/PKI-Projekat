import { createContext } from "react";
import type { Projection } from "../../types/projection";
import type { CartItem } from "../../types/cart";

export interface CartContextType {
  cart: CartItem[];
  addToCart: (projection: Projection, quantity?: number, projectionTime?: string) => void;
  removeFromCart: (id: string, projectionTime?: string) => void;
  getQuantity: (id: string, projectionTime?: string) => number;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);
