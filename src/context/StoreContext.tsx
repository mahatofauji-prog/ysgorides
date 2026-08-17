import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  ProductVariant,
  Category,
  CartItem,
  Order,
  OrderStatus,
  Review,
  Coupon,
  SiteSettings,
  Address,
} from '../types';
import {
  INITIAL_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_ORDERS,
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  message: string;
}

interface StoreContextType {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  reviews: Review[];
  coupons: Coupon[];
  settings: SiteSettings;
  appliedCoupon: Coupon | null;
  toasts: ToastMessage[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  // Cart Actions
  addToCart: (product: Product, variantId?: string, quantity?: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartTax: number;
  cartShipping: number;
  cartGrandTotal: number;
  // Wishlist
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;
  // Coupon
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  // Orders
  createOrder: (orderPayload: {
    customer: { name: string; email: string; phone: string };
    shippingAddress: Address;
    paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD';
    paymentTransactionId?: string;
    notes?: string;
  }) => Promise<Order>;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    trackingNumber?: string,
    courierPartner?: string,
    notes?: string
  ) => void;
  cancelOrder: (orderId: string, reason?: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
  getOrderByNumber: (orderNumber: string) => Order | undefined;
  // Reviews
  addReview: (review: Omit<Review, 'id' | 'date' | 'status' | 'helpfulCount'>) => void;
  moderateReview: (reviewId: string, status: 'approved' | 'rejected') => void;
  getProductReviews: (productId: string) => Review[];
  // Admin Operations
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;
  updateVariantStock: (productId: string, variantId: string, newStock: number) => void;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
  addCategory: (category: Category) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;
  // Toast
  showToast: (type: 'success' | 'error' | 'info' | 'warning', message: string, title?: string) => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from localStorage if available
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ys_products_v1');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('ys_categories_v1');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('ys_cart_v1');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('ys_wishlist_v1');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('ys_orders_v1');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('ys_reviews_v1');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('ys_coupons_v1');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('ys_settings_v1');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Persist states
  useEffect(() => {
    localStorage.setItem('ys_products_v1', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ys_categories_v1', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('ys_cart_v1', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ys_wishlist_v1', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('ys_orders_v1', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ys_reviews_v1', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('ys_coupons_v1', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('ys_settings_v1', JSON.stringify(settings));
  }, [settings]);

  // Toast Helper
  const showToast = (type: 'success' | 'error' | 'info' | 'warning', message: string, title?: string) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, type, message, title }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product: Product, variantId?: string, quantity: number = 1) => {
    const targetVariant = variantId
      ? product.variants.find((v) => v.id === variantId) || product.variants[0]
      : product.variants[0];

    if (!targetVariant) {
      showToast('error', 'Variant not available for this product.');
      return;
    }

    if (targetVariant.stock <= 0) {
      showToast('error', `Sorry, ${product.name} (${targetVariant.size}) is currently out of stock.`);
      return;
    }

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === targetVariant.id
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        if (newQty > targetVariant.stock) {
          showToast('warning', `Maximum available stock is ${targetVariant.stock} units.`);
          updated[existingIndex].quantity = targetVariant.stock;
        } else {
          updated[existingIndex].quantity = newQty;
          showToast('success', `Updated quantity for ${product.name} (${targetVariant.size})`);
        }
        return updated;
      } else {
        const safeQty = Math.min(quantity, targetVariant.stock);
        showToast('success', `Added ${product.name} (${targetVariant.size}) to cart`);
        return [
          ...prev,
          {
            productId: product.id,
            product,
            variantId: targetVariant.id,
            variant: targetVariant,
            quantity: safeQty,
          },
        ];
      }
    });
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.variantId === variantId)));
    showToast('info', 'Item removed from shopping cart');
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }

    setCart((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.variantId === variantId) {
          const maxStock = item.variant.stock;
          if (quantity > maxStock) {
            showToast('warning', `Only ${maxStock} units currently available in stock.`);
            return { ...item, quantity: maxStock };
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Calculations
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cart.reduce((sum, item) => {
    return sum + item.variant.price * item.quantity;
  }, 0);

  let cartDiscount = 0;
  if (appliedCoupon && cartSubtotal >= appliedCoupon.minOrderValue) {
    if (appliedCoupon.discountType === 'flat') {
      cartDiscount = appliedCoupon.discountValue;
    } else if (appliedCoupon.discountType === 'percentage') {
      const calculated = (cartSubtotal * appliedCoupon.discountValue) / 100;
      cartDiscount = appliedCoupon.maxDiscount ? Math.min(calculated, appliedCoupon.maxDiscount) : calculated;
    }
  }

  const taxableAmount = Math.max(0, cartSubtotal - cartDiscount);
  // All listed prices in India are usually GST inclusive or breakdown calculated
  const cartTax = Number(((taxableAmount * (settings.taxRatePercent || 18)) / (100 + (settings.taxRatePercent || 18))).toFixed(2));
  const cartShipping = cartSubtotal >= settings.freeShippingThreshold || cartSubtotal === 0 ? 0 : 50;
  const cartGrandTotal = Math.max(0, cartSubtotal - cartDiscount + cartShipping);

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('info', 'Removed from Wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('success', 'Added to Wishlist');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);
  const wishlistCount = wishlist.length;

  // Coupon
  const applyCoupon = (code: string) => {
    const formatted = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === formatted && c.active);

    if (!found) {
      showToast('error', `Coupon code "${code}" is invalid or expired.`);
      return { success: false, message: 'Invalid or inactive coupon code.' };
    }

    if (cartSubtotal < found.minOrderValue) {
      const diff = found.minOrderValue - cartSubtotal;
      showToast('warning', `Add ₹${diff} more to apply coupon ${found.code}. (Min ₹${found.minOrderValue})`);
      return { success: false, message: `Minimum order value for ${found.code} is ₹${found.minOrderValue}.` };
    }

    setAppliedCoupon(found);
    showToast('success', `Coupon ${found.code} applied successfully!`);
    return { success: true, message: `Coupon applied: ${found.description}` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('info', 'Coupon removed.');
  };

  // Orders
  const createOrder = async (orderPayload: {
    customer: { name: string; email: string; phone: string };
    shippingAddress: Address;
    paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD';
    paymentTransactionId?: string;
    notes?: string;
  }): Promise<Order> => {
    const timestamp = new Date();
    const orderNum = `YS-${timestamp.getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const orderItems = cart.map((item) => ({
      productId: item.productId,
      productName: item.product.name,
      productImage: item.variant.image || item.product.images[0],
      variantSize: item.variant.size,
      sku: item.variant.sku,
      price: item.variant.price,
      mrp: item.variant.mrp,
      quantity: item.quantity,
      subtotal: item.variant.price * item.quantity,
    }));

    // Deduct stock from products
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const matchedCartItems = cart.filter((c) => c.productId === p.id);
        if (matchedCartItems.length === 0) return p;

        const updatedVariants = p.variants.map((v) => {
          const item = matchedCartItems.find((c) => c.variantId === v.id);
          if (item) {
            return {
              ...v,
              stock: Math.max(0, v.stock - item.quantity),
            };
          }
          return v;
        });
        return { ...p, variants: updatedVariants };
      })
    );

    // Calculate delivery date (approx 2 to 4 days)
    const estDate = new Date();
    estDate.setDate(estDate.getDate() + 3);
    const estDateStr = estDate.toISOString().split('T')[0];

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: timestamp.toISOString(),
      customer: orderPayload.customer,
      shippingAddress: orderPayload.shippingAddress,
      items: orderItems,
      subtotal: cartSubtotal,
      discountAmount: cartDiscount,
      couponCode: appliedCoupon?.code,
      shippingFee: cartShipping,
      taxAmount: cartTax,
      totalAmount: cartGrandTotal,
      paymentMethod: orderPayload.paymentMethod,
      paymentStatus: orderPayload.paymentMethod === 'COD' ? 'Pending' : 'Paid',
      paymentTransactionId: orderPayload.paymentTransactionId || (orderPayload.paymentMethod !== 'COD' ? `TXN-${Date.now()}` : undefined),
      status: 'Confirmed',
      courierPartner: 'Delhivery Express / Ekart Kamtaul Express',
      trackingNumber: `YS-TRACK-${Math.floor(100000 + Math.random() * 900000)}`,
      estimatedDeliveryDate: estDateStr,
      notes: orderPayload.notes,
      timeline: [
        {
          status: 'Pending',
          date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          description: `Order received via ${orderPayload.paymentMethod} payment method.`,
        },
        {
          status: 'Confirmed',
          date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          description: `Order confirmed at YS GoRides Kamtaul Depot. Preparing for packaging.`,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (
    orderId: string,
    status: OrderStatus,
    trackingNumber?: string,
    courierPartner?: string,
    notes?: string
  ) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const nowStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
          const newTimeline = [...order.timeline];
          newTimeline.push({
            status,
            date: nowStr,
            description: notes || `Order status updated to ${status}.`,
          });

          return {
            ...order,
            status,
            trackingNumber: trackingNumber || order.trackingNumber,
            courierPartner: courierPartner || order.courierPartner,
            paymentStatus: status === 'Delivered' && order.paymentMethod === 'COD' ? 'Paid' : order.paymentStatus,
            timeline: newTimeline,
          };
        }
        return order;
      })
    );
    showToast('success', `Order status updated to "${status}"`);
  };

  const cancelOrder = (orderId: string, reason?: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const nowStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
          return {
            ...order,
            status: 'Cancelled',
            timeline: [
              ...order.timeline,
              {
                status: 'Cancelled',
                date: nowStr,
                description: reason ? `Cancelled: ${reason}` : 'Order cancelled by user/admin.',
              },
            ],
          };
        }
        return order;
      })
    );
    showToast('info', 'Order cancelled successfully.');
  };

  const getOrderById = (orderId: string) => orders.find((o) => o.id === orderId);
  const getOrderByNumber = (orderNumber: string) =>
    orders.find((o) => o.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase());

  // Reviews
  const addReview = (reviewData: Omit<Review, 'id' | 'date' | 'status' | 'helpfulCount'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'approved', // Auto-approved for realistic customer feel, can be moderated in admin
      helpfulCount: 0,
    };
    setReviews((prev) => [newRev, ...prev]);

    // Recalculate product rating
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === reviewData.productId) {
          const prodReviews = [...reviews.filter((r) => r.productId === p.id && r.status === 'approved'), newRev];
          const avg = prodReviews.reduce((acc, r) => acc + r.rating, 0) / prodReviews.length;
          return {
            ...p,
            rating: Number(avg.toFixed(1)),
            reviewCount: prodReviews.length,
          };
        }
        return p;
      })
    );
    showToast('success', 'Thank you! Your verified review has been submitted.');
  };

  const moderateReview = (reviewId: string, status: 'approved' | 'rejected') => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, status } : r))
    );
    showToast('info', `Review status changed to ${status}`);
  };

  const getProductReviews = (productId: string) =>
    reviews.filter((r) => r.productId === productId && r.status === 'approved');

  // Admin Product Operations
  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast('success', `Product "${product.name}" added to catalog.`);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    showToast('success', `Product "${product.name}" updated successfully.`);
  };

  const deleteProduct = (id: string) => {
    const prod = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('info', `Product "${prod?.name || id}" removed.`);
  };

  const duplicateProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    const duplicated: Product = {
      ...target,
      id: `prod-${Date.now()}`,
      name: `${target.name} (Copy)`,
      slug: `${target.slug}-copy-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [duplicated, ...prev]);
    showToast('success', `Duplicated "${target.name}"`);
  };

  const updateVariantStock = (productId: string, variantId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedVariants = p.variants.map((v) =>
            v.id === variantId ? { ...v, stock: Math.max(0, newStock) } : v
          );
          return { ...p, variants: updatedVariants };
        }
        return p;
      })
    );
    showToast('success', 'Inventory stock adjusted.');
  };

  // Admin Settings
  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    showToast('success', 'Store settings and business details saved.');
  };

  // Admin Categories
  const addCategory = (category: Category) => {
    setCategories((prev) => [...prev, category]);
    showToast('success', `Category "${category.name}" created.`);
  };

  const updateCategory = (category: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === category.id ? category : c)));
    showToast('success', `Category "${category.name}" updated.`);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('info', 'Category removed.');
  };

  // Admin Coupons
  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [...prev, coupon]);
    showToast('success', `Coupon "${coupon.code}" created.`);
  };

  const updateCoupon = (coupon: Coupon) => {
    setCoupons((prev) => prev.map((c) => (c.id === coupon.id ? coupon : c)));
    showToast('success', `Coupon "${coupon.code}" updated.`);
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showToast('info', 'Coupon deleted.');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        cart,
        wishlist,
        orders,
        reviews,
        coupons,
        settings,
        appliedCoupon,
        toasts,
        searchTerm,
        setSearchTerm,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartTax,
        cartShipping,
        cartGrandTotal,
        toggleWishlist,
        isInWishlist,
        wishlistCount,
        applyCoupon,
        removeCoupon,
        createOrder,
        updateOrderStatus,
        cancelOrder,
        getOrderById,
        getOrderByNumber,
        addReview,
        moderateReview,
        getProductReviews,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        updateVariantStock,
        updateSettings,
        addCategory,
        updateCategory,
        deleteCategory,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        showToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
