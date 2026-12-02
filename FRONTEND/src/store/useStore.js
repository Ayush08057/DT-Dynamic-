import { create } from 'zustand';

const getWishlistKey = (user) => {
  if (!user) return 'dt_wishlist_guest';
  if (user.role === 'admin') return null;
  const identifier = user.id || user._id || user.email || 'default';
  return `dt_wishlist_user_${identifier}`;
};

const loadWishlist = (user) => {
  const key = getWishlistKey(user);
  if (!key) return [];
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const getCartKey = (user) => {
  if (!user || user.role === 'admin') return null;
  const identifier = user.id || user._id || user.email || 'default';
  return `dt_cart_user_${identifier}`;
};

const loadCart = (user) => {
  const key = getCartKey(user);
  if (!key) return [];
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const initialUser = JSON.parse(localStorage.getItem('dt_user') || 'null');

export const useStore = create((set, get) => ({
  // Cart (requires authenticated user; isolated per account)
  cart: loadCart(initialUser),
  appliedCoupon: JSON.parse(localStorage.getItem('dt_coupon') || 'null'),
  
  addToCart: (product, quantity = 1) => {
    const currentUser = get().user;
    if (!currentUser || currentUser.role === 'admin') {
      return false;
    }
    const cart = get().cart;
    const existingIndex = cart.findIndex(item => item._id === product._id);
    let updatedCart;
    if (existingIndex > -1) {
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart = [...cart, { ...product, quantity }];
    }
    const cartKey = getCartKey(currentUser);
    if (cartKey) localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    set({ cart: updatedCart });
    return true;
  },

  removeFromCart: (productId) => {
    const updatedCart = get().cart.filter(item => item._id !== productId);
    const cartKey = getCartKey(get().user);
    if (cartKey) localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    set({ cart: updatedCart });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    const updatedCart = get().cart.map(item =>
      item._id === productId ? { ...item, quantity } : item
    );
    const cartKey = getCartKey(get().user);
    if (cartKey) localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    set({ cart: updatedCart });
  },

  clearCart: () => {
    const cartKey = getCartKey(get().user);
    if (cartKey) localStorage.removeItem(cartKey);
    localStorage.removeItem('dt_coupon');
    set({ cart: [], appliedCoupon: null });
  },

  applyCoupon: (coupon) => {
    localStorage.setItem('dt_coupon', JSON.stringify(coupon));
    set({ appliedCoupon: coupon });
  },

  removeCoupon: () => {
    localStorage.removeItem('dt_coupon');
    set({ appliedCoupon: null });
  },

  getCartTotals: () => {
    const cart = get().cart;
    const coupon = get().appliedCoupon;
    const subtotal = cart.reduce((sum, item) => sum + (item.sellingPrice * item.quantity), 0);
    let discount = 0;
    if (coupon) {
      discount = coupon.discount;
    }
    const total = Math.max(0, subtotal - discount);
    const gstAmount = Math.round((total * 0.18) / 1.18);
    const totalUnits = cart.reduce((sum, i) => sum + i.quantity, 0);
    const productCount = cart.length;
    return {
      subtotal,
      discount,
      total,
      gstAmount,
      itemCount: productCount,
      productCount,
      totalUnits
    };
  },

  // Wishlist (isolated per account/guest; disabled for admin)
  wishlist: loadWishlist(initialUser),
  toggleWishlist: (product) => {
    const currentUser = get().user;
    if (currentUser?.role === 'admin') {
      return;
    }
    const wishlist = get().wishlist;
    const exists = wishlist.some(item => item._id === product._id);
    let updated;
    if (exists) {
      updated = wishlist.filter(item => item._id !== product._id);
    } else {
      updated = [...wishlist, product];
    }
    const key = getWishlistKey(currentUser);
    if (key) localStorage.setItem(key, JSON.stringify(updated));
    set({ wishlist: updated });
  },

  // Comparison (up to 4 products)
  compareList: JSON.parse(localStorage.getItem('dt_compare') || '[]'),
  addToCompare: (product) => {
    const list = get().compareList;
    if (list.length >= 4) {
      alert("You can compare up to 4 televisions at once.");
      return;
    }
    if (!list.some(p => p._id === product._id)) {
      const updated = [...list, product];
      localStorage.setItem('dt_compare', JSON.stringify(updated));
      set({ compareList: updated });
    }
  },
  removeFromCompare: (productId) => {
    const updated = get().compareList.filter(p => p._id !== productId);
    localStorage.setItem('dt_compare', JSON.stringify(updated));
    set({ compareList: updated });
  },
  clearCompare: () => {
    localStorage.removeItem('dt_compare');
    set({ compareList: [] });
  },

  // Auth
  user: initialUser,
  token: localStorage.getItem('dt_token') || null,
  login: (user, token) => {
    localStorage.setItem('dt_user', JSON.stringify(user));
    localStorage.setItem('dt_token', token);
    set({ user, token, wishlist: loadWishlist(user), cart: loadCart(user) });
  },
  logout: () => {
    localStorage.removeItem('dt_user');
    localStorage.removeItem('dt_token');
    set({ user: null, token: null, wishlist: loadWishlist(null), cart: [] });
  },

  // UI Modals
  isCartDrawerOpen: false,
  setCartDrawerOpen: (isOpen) => set({ isCartDrawerOpen: isOpen }),
  isSearchOpen: false,
  setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),
  quickViewProduct: null,
  setQuickViewProduct: (product) => set({ quickViewProduct: product })
}));
