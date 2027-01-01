import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_DISHES, PROMO_CODES } from '../data/menu';
import {
  AddOnOption,
  CartItem,
  CheckoutFormData,
  Dish,
  FulfillmentMethod,
  Order,
  OrderStatusStep,
  SizeOption,
  ToastMessage,
} from '../types';
import { calculateOrderPricing, generateOrderId, getCartItemUnitPrice } from '../utils/pricing';
import {
  loadCart,
  loadFavorites,
  loadOrders,
  loadPromoCode,
  saveCart,
  saveFavorites,
  saveOrders,
  savePromoCode,
} from '../utils/storage';

function buildCartItemKey(
  dishId: string,
  sizeId: string,
  addOnIds: string[],
  specialInstructions: string,
): string {
  const sortedAddOns = [...addOnIds].sort().join(',');
  return `${dishId}__${sizeId}__${sortedAddOns}__${specialInstructions.trim().toLowerCase()}`;
}

export function useFoodieStore() {
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [promoCode, setPromoCode] = useState<string | null>(() => loadPromoCode());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    savePromoCode(promoCode);
  }, [promoCode]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, detail?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, detail }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast],
  );

  const addToCart = useCallback(
    (
      dish: Dish,
      options?: {
        size?: SizeOption;
        addOns?: AddOnOption[];
        specialInstructions?: string;
        quantity?: number;
      },
    ) => {
      const selectedSize = options?.size ?? dish.sizes[0];
      const selectedAddOns = options?.addOns ?? [];
      const specialInstructions = (options?.specialInstructions ?? '').trim();
      const quantityToAdd = options?.quantity ?? 1;

      const key = buildCartItemKey(
        dish.id,
        selectedSize.id,
        selectedAddOns.map((a) => a.id),
        specialInstructions,
      );

      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartItemId === key);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex ? { ...item, quantity: item.quantity + quantityToAdd } : item,
          );
        }

        const newItem: CartItem = {
          cartItemId: key,
          dishId: dish.id,
          name: dish.name,
          category: dish.category,
          unitBasePrice: dish.price,
          image: dish.image,
          artworkVariant: dish.artworkVariant,
          artworkAccent: dish.artworkAccent,
          artworkGround: dish.artworkGround,
          selectedSize,
          selectedAddOns,
          specialInstructions,
          quantity: quantityToAdd,
        };
        return [...prev, newItem];
      });

      const addOnsLabel =
        selectedAddOns.length > 0 ? ` · +${selectedAddOns.length} add-on${selectedAddOns.length > 1 ? 's' : ''}` : '';
      pushToast(`Added ${dish.name}`, `${selectedSize.label}${addOnsLabel}`);
    },
    [pushToast],
  );

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback(
    (cartItemId: string) => {
      setCart((prev) => {
        const found = prev.find((item) => item.cartItemId === cartItemId);
        if (found) {
          pushToast(`Removed ${found.name}`);
        }
        return prev.filter((item) => item.cartItemId !== cartItemId);
      });
    },
    [pushToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const toggleFavorite = useCallback(
    (dishId: string) => {
      const dish = MENU_DISHES.find((d) => d.id === dishId);
      setFavorites((prev) => {
        const exists = prev.includes(dishId);
        if (exists) {
          if (dish) pushToast('Removed from favorites', dish.name);
          return prev.filter((id) => id !== dishId);
        }
        if (dish) pushToast('Saved to favorites', dish.name);
        return [...prev, dishId];
      });
    },
    [pushToast],
  );

  const applyPromoCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: 'Enter a promo code to apply.' };
      }
      const found = PROMO_CODES[normalized];
      if (!found) {
        return { ok: false, message: `Code "${normalized}" is invalid. Try WELCOME10.` };
      }
      setPromoCode(found.code);
      pushToast(`Promo ${found.code} applied`, `${found.discountPercent}% off your subtotal`);
      return { ok: true, message: `${found.code} applied — ${found.discountPercent}% off.` };
    },
    [pushToast],
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    pushToast('Promo code removed');
  }, [pushToast]);

  const placeOrder = useCallback(
    (customer: CheckoutFormData, fulfillment: FulfillmentMethod): Order => {
      const pricing = calculateOrderPricing(cart, promoCode, fulfillment);
      const newOrder: Order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        items: cart,
        pricing,
        customer: { ...customer, fulfillment },
        estimatedReadyText: customer.timeSlot,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setPromoCode(null);
      pushToast(`Order ${newOrder.id} confirmed`, `Estimated ${customer.timeSlot}`);
      return newOrder;
    },
    [cart, promoCode, pushToast],
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatusStep) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order)),
    );
  }, []);

  const reorderFromHistory = useCallback(
    (order: Order) => {
      setCart((prev) => {
        const merged = [...prev];
        order.items.forEach((orderItem) => {
          const idx = merged.findIndex((c) => c.cartItemId === orderItem.cartItemId);
          if (idx >= 0) {
            merged[idx] = { ...merged[idx], quantity: merged[idx].quantity + orderItem.quantity };
          } else {
            merged.push({ ...orderItem });
          }
        });
        return merged;
      });
      pushToast(`Added items from ${order.id}`, `${order.items.length} dish${order.items.length === 1 ? '' : 'es'} added to bag`);
    },
    [pushToast],
  );

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + getCartItemUnitPrice(item) * item.quantity, 0),
    [cart],
  );

  const defaultPricing = useMemo(
    () => calculateOrderPricing(cart, promoCode, 'delivery'),
    [cart, promoCode],
  );

  return {
    cart,
    cartItemCount,
    cartSubtotal,
    defaultPricing,
    favorites,
    orders,
    promoCode,
    toasts,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    applyPromoCode,
    removePromoCode,
    placeOrder,
    updateOrderStatus,
    reorderFromHistory,
    dismissToast,
  };
}
