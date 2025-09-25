import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "react-toastify";

const useCartStore = create(
  persist(
    (set, get) => ({
      // Cart state
      cartItems: [],
      totalQuantity: 0,
      totalAmount: 0,
      isLoading: false,

      // Add item to cart
      addToCart: (product, size, quantity = 1) => {
        const state = get();

        // Validate required fields
        if (!product || !size) {
          toast.error("Please select a size");
          return;
        }

        // Check if item already exists in cart
        const existingItemIndex = state.cartItems.findIndex(
          (item) => item._id === product._id && item.size === size
        );

        let updatedCartItems;

        if (existingItemIndex !== -1) {
          // Update quantity of existing item
          updatedCartItems = state.cartItems.map((item, index) =>
            index === existingItemIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          toast.success("Quantity updated in cart");
        } else {
          // Add new item to cart
          const newItem = {
            _id: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            quantity,
            category: product.category,
            subCategory: product.subCategory,
          };
          updatedCartItems = [...state.cartItems, newItem];
          toast.success("Added to cart");
        }

        set({
          cartItems: updatedCartItems,
          ...calculateTotals(updatedCartItems),
        });
      },

      // Remove item from cart
      removeFromCart: (productId, size) => {
        const state = get();
        const updatedCartItems = state.cartItems.filter(
          (item) => !(item._id === productId && item.size === size)
        );

        set({
          cartItems: updatedCartItems,
          ...calculateTotals(updatedCartItems),
        });

        toast.success("Item removed from cart");
      },

      // Update item quantity
      updateQuantity: (productId, size, newQuantity) => {
        if (newQuantity <= 0) {
          get().removeFromCart(productId, size);
          return;
        }

        const state = get();
        const updatedCartItems = state.cartItems.map((item) =>
          item._id === productId && item.size === size
            ? { ...item, quantity: newQuantity }
            : item
        );

        set({
          cartItems: updatedCartItems,
          ...calculateTotals(updatedCartItems),
        });
      },

      // Increase quantity
      increaseQuantity: (productId, size) => {
        const state = get();
        const item = state.cartItems.find(
          (item) => item._id === productId && item.size === size
        );

        if (item) {
          get().updateQuantity(productId, size, item.quantity + 1);
        }
      },

      // Decrease quantity
      decreaseQuantity: (productId, size) => {
        const state = get();
        const item = state.cartItems.find(
          (item) => item._id === productId && item.size === size
        );

        if (item && item.quantity > 1) {
          get().updateQuantity(productId, size, item.quantity - 1);
        } else if (item && item.quantity === 1) {
          get().removeFromCart(productId, size);
        }
      },

      // Clear entire cart
      clearCart: () => {
        set({
          cartItems: [],
          totalQuantity: 0,
          totalAmount: 0,
        });
        toast.success("Cart cleared");
      },

      // Get cart item by product id and size
      getCartItem: (productId, size) => {
        const state = get();
        return state.cartItems.find(
          (item) => item._id === productId && item.size === size
        );
      },

      // Get quantity of specific item
      getItemQuantity: (productId, size) => {
        const item = get().getCartItem(productId, size);
        return item ? item.quantity : 0;
      },

      // Check if item is in cart
      isInCart: (productId, size) => {
        return !!get().getCartItem(productId, size);
      },

      // Get cart summary
      getCartSummary: () => {
        const state = get();
        return {
          items: state.cartItems,
          totalQuantity: state.totalQuantity,
          totalAmount: state.totalAmount,
          itemCount: state.cartItems.length,
        };
      },

      // Apply discount
      applyDiscount: (discountCode) => {
        const state = get();
        // This would typically connect to your backend to validate discount codes
        let discountAmount = 0;

        switch (discountCode.toUpperCase()) {
          case "WELCOME10":
            discountAmount = state.totalAmount * 0.1; // 10% discount
            break;
          case "SUMMER20":
            discountAmount = state.totalAmount * 0.2; // 20% discount
            break;
          case "FREESHIP":
            discountAmount = 50; // Fixed shipping discount
            break;
          default:
            toast.error("Invalid discount code");
            return null;
        }

        toast.success(`Discount applied: $${discountAmount.toFixed(2)}`);
        return {
          code: discountCode,
          amount: discountAmount,
          newTotal: state.totalAmount - discountAmount,
        };
      },

      // Calculate shipping
      calculateShipping: (method = "standard") => {
        const state = get();

        if (state.totalAmount > 100) {
          return 0; // Free shipping over $100
        }

        switch (method) {
          case "express":
            return 15;
          case "overnight":
            return 25;
          default:
            return 8; // Standard shipping
        }
      },

      // Set loading state
      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      // Sync cart with backend (for logged in users)
      syncWithBackend: async (token) => {
        if (!token) return;

        try {
          set({ isLoading: true });

          // This would be your API call to sync cart with backend
          // const response = await fetch('/api/cart/sync', {
          //   method: 'POST',
          //   headers: {
          //     'Authorization': `Bearer ${token}`,
          //     'Content-Type': 'application/json'
          //   },
          //   body: JSON.stringify({ cartItems: get().cartItems })
          // });

          // For now, just simulate success
          console.log("Cart synced with backend");
        } catch (error) {
          console.error("Failed to sync cart:", error);
          toast.error("Failed to sync cart");
        } finally {
          set({ isLoading: false });
        }
      },

      // Initialize cart (can be called on app start)
      initializeCart: () => {
        const state = get();
        set({
          ...calculateTotals(state.cartItems),
        });
      },
    }),
    {
      name: "fashion-cart-storage", // Storage key
      partialize: (state) => ({
        cartItems: state.cartItems,
        totalQuantity: state.totalQuantity,
        totalAmount: state.totalAmount,
      }),
    }
  )
);

// Helper function to calculate totals
const calculateTotals = (cartItems) => {
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    totalQuantity,
    totalAmount: Math.round(totalAmount * 100) / 100, // Round to 2 decimal places
  };
};

export default useCartStore;

// Export individual actions for convenience
export const {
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
} = useCartStore.getState();
