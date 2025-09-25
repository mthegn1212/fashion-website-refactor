import { useEffect } from "react";
import useCartStore from "../store/cartStore";

// Custom hook for cart operations
export const useCart = () => {
  const {
    cartItems,
    totalQuantity,
    totalAmount,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getCartItem,
    getItemQuantity,
    isInCart,
    getCartSummary,
    applyDiscount,
    calculateShipping,
    syncWithBackend,
    initializeCart,
  } = useCartStore();

  // Initialize cart on first load
  useEffect(() => {
    initializeCart();
  }, [initializeCart]);

  return {
    // State
    cartItems,
    totalQuantity,
    totalAmount,
    isLoading,
    isEmpty: cartItems.length === 0,

    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getCartItem,
    getItemQuantity,
    isInCart,
    getCartSummary,
    applyDiscount,
    calculateShipping,
    syncWithBackend,

    // Computed values
    itemCount: cartItems.length,
    formattedTotal: `$${totalAmount.toFixed(2)}`,

    // Helper functions
    getTotalWithShipping: (shippingMethod = "standard") => {
      const shipping = calculateShipping(shippingMethod);
      return totalAmount + shipping;
    },

    getFormattedTotalWithShipping: (shippingMethod = "standard") => {
      const total = totalAmount + calculateShipping(shippingMethod);
      return `$${total.toFixed(2)}`;
    },
  };
};

// Hook for specific cart item
export const useCartItem = (productId, size) => {
  const {
    getCartItem,
    getItemQuantity,
    isInCart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCartStore();

  const item = getCartItem(productId, size);
  const quantity = getItemQuantity(productId, size);
  const inCart = isInCart(productId, size);

  return {
    item,
    quantity,
    inCart,
    addToCart: (product, selectedSize, qty = 1) =>
      addToCart(product, selectedSize || size, qty),
    removeFromCart: () => removeFromCart(productId, size),
    increaseQuantity: () => increaseQuantity(productId, size),
    decreaseQuantity: () => decreaseQuantity(productId, size),
  };
};

export default useCart;
