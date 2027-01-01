import {
  FREE_DELIVERY_THRESHOLD,
  PROMO_CODES,
  STANDARD_DELIVERY_FEE,
  TAX_RATE,
} from '../data/menu';
import { CartItem, FulfillmentMethod, OrderPricing } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getCartItemUnitPrice(item: CartItem): number {
  const addOnsSum = item.selectedAddOns.reduce((sum, addOn) => sum + addOn.price, 0);
  return item.unitBasePrice + item.selectedSize.priceDelta + addOnsSum;
}

export function getCartItemLineTotal(item: CartItem): number {
  return getCartItemUnitPrice(item) * item.quantity;
}

export function calculateOrderPricing(
  items: CartItem[],
  promoCode: string | null,
  fulfillment: FulfillmentMethod = 'delivery',
): OrderPricing {
  const subtotal = items.reduce((sum, item) => sum + getCartItemLineTotal(item), 0);

  const normalizedPromo = promoCode ? promoCode.trim().toUpperCase() : null;
  const promo = normalizedPromo ? PROMO_CODES[normalizedPromo] : undefined;
  const discountAmount = promo ? (subtotal * promo.discountPercent) / 100 : 0;

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const qualifiesForFreeDelivery = discountedSubtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const deliveryFee =
    fulfillment === 'pickup' || qualifiesForFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;

  const taxAmount = discountedSubtotal * TAX_RATE;
  const total = discountedSubtotal + deliveryFee + taxAmount;

  return {
    subtotal,
    discountAmount,
    deliveryFee,
    taxAmount,
    total,
    appliedPromoCode: promo ? promo.code : null,
  };
}

export function generateOrderId(): string {
  const timestampPart = Date.now().toString(36).slice(-4).toUpperCase();
  const randomPart = Math.floor(1000 + Math.random() * 9000).toString();
  return `FH-${timestampPart}${randomPart}`;
}
