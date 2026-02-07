import React, { createContext, useContext, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { useCartQuery, useAddToCart, useUpdateCartItem, useRemoveCartItem, useApplyCartDiscount, useRemoveCartDiscount, useCheckout } from '@/hooks/useCart';
import type { Cart, Product } from '@/types';

interface CartContextType {
  cart: Cart | null;
  isLoading: boolean;
  addItem: (product: Product, quantity: number, planId?: number, variantId?: number) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  applyDiscount: (code: string) => Promise<{ success: boolean; error?: string }>;
  removeDiscount: () => void;
  clearCart: () => void;
  checkout: () => Promise<{ success: boolean; data?: any; error?: string }>;
  itemCount: number;
  subtotal: number;
  taxAmount: number;
  total: number;
  discountAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const isPortal = isAuthenticated && user?.role === 'portal';

  const { data: cart, isLoading } = useCartQuery(isPortal);
  const addToCartMutation = useAddToCart();
  const updateItemMutation = useUpdateCartItem();
  const removeItemMutation = useRemoveCartItem();
  const applyDiscountMutation = useApplyCartDiscount();
  const removeDiscountMutation = useRemoveCartDiscount();
  const checkoutMutation = useCheckout();

  const addItem = (product: Product, quantity: number, planId?: number, variantId?: number) => {
    addToCartMutation.mutate({
      productId: product.id,
      variantId,
      recurringPlanId: planId,
      quantity,
    });
  };

  const removeItem = (itemId: number) => {
    removeItemMutation.mutate(itemId);
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    updateItemMutation.mutate({ itemId, quantity });
  };

  const applyDiscount = async (code: string): Promise<{ success: boolean; error?: string }> => {
    try {
      await applyDiscountMutation.mutateAsync(code);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.response?.data?.error || 'Invalid discount code' };
    }
  };

  const removeDiscount = () => {
    removeDiscountMutation.mutate();
  };

  const clearCart = () => {
    // Remove all items by calling removeItem for each
    if (cart?.items) {
      cart.items.forEach(item => removeItemMutation.mutate(item.id));
    }
  };

  const doCheckout = async (): Promise<{ success: boolean; data?: any; error?: string }> => {
    try {
      const data = await checkoutMutation.mutateAsync();
      return { success: true, data };
    } catch (err: any) {
      return { success: false, error: err.response?.data?.error || 'Checkout failed' };
    }
  };

  const items = cart?.items || [];
  const subtotal = useMemo(() =>
    items.reduce((sum, item) => {
      const price = item.product?.salesPrice || 0;
      const variantExtra = item.variant?.extraPrice || 0;
      return sum + (price + variantExtra) * item.quantity;
    }, 0),
  [items]);

  const discountAmount = useMemo(() => {
    if (!cart?.discount) return 0;
    if (cart.discount.type === 'percentage') return subtotal * (cart.discount.amount / 100);
    return cart.discount.amount;
  }, [cart?.discount, subtotal]);

  const taxAmount = (subtotal - discountAmount) * 0.1;
  const total = subtotal - discountAmount + taxAmount;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart: cart || null,
      isLoading,
      addItem,
      removeItem,
      updateQuantity,
      applyDiscount,
      removeDiscount,
      clearCart,
      checkout: doCheckout,
      itemCount,
      subtotal,
      taxAmount,
      total,
      discountAmount,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Keep backward compat
export const useCart = useCartContext;
