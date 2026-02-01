import React, { createContext, useContext, useState, ReactNode } from "react";
import { CartItem, Product } from "@/types/rental";
import { addDays } from "date-fns";

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity: number, rentalType: 'hourly' | 'daily' | 'weekly', startDate: Date, endDate: Date) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (
    product: Product,
    quantity: number,
    rentalType: 'hourly' | 'daily' | 'weekly',
    startDate: Date,
    endDate: Date
  ) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          rentalStart: startDate,
          rentalEnd: endDate,
          rentalType
        };
        return updated;
      }
      return [...prev, { product, quantity, rentalStart: startDate, rentalEnd: endDate, rentalType }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const getTotalAmount = () => {
    return items.reduce((total, item) => {
      let price = 0;
      const startDate = new Date(item.rentalStart);
      const endDate = new Date(item.rentalEnd);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      
      switch (item.rentalType) {
        case 'hourly': {
          const hours = Math.ceil(diffTime / (1000 * 60 * 60));
          price = item.product.pricePerHour * hours;
          break;
        }
        case 'daily': {
          const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
          price = item.product.pricePerDay * days;
          break;
        }
        case 'weekly': {
          const weeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7)) || 1;
          price = item.product.pricePerWeek * weeks;
          break;
        }
      }
      return total + price * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalAmount,
        itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
