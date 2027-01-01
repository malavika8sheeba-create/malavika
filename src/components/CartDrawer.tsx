import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FREE_DELIVERY_THRESHOLD } from '../data/menu';
import { CartItem, OrderPricing } from '../types';
import { formatCurrency, getCartItemLineTotal } from '../utils/pricing';
import { DishArtwork } from './DishArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  pricing: OrderPricing;
  promoCode: string | null;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onRemovePromo: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  pricing,
  promoCode,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
}: CartDrawerProps) {
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const discountedSubtotal = Math.max(0, pricing.subtotal - pricing.discountAmount);
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - discountedSubtotal);
  const freeDeliveryProgress = Math.min(100, (discountedSubtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handlePromoSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = onApplyPromo(promoInput);
    setPromoFeedback(result);
    if (result.ok) {
      setPromoInput('');
    }
  };

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Your FoodieHub bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-md flex-col border-l border-[#E7E5E4] bg-[#FAF9F6] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-white px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">Your Order</h2>
            <p className="text-xs text-[#57534E] tabular-nums">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} item
              {cart.reduce((sum, i) => sum + i.quantity, 0) === 1 ? '' : 's'} in bag
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F5F5F4] hover:text-[#1C1917] transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#57534E]">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-[#1C1917]">
              Your bag is empty
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">
              Explore our seasonal menu to add chef-crafted plates and pairings.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#C2410C] transition-colors"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Free Delivery Progress */}
            <div className="border-b border-[#E7E5E4] bg-white px-6 py-3">
              <div className="flex items-center justify-between text-xs">
                {amountToFreeDelivery > 0 ? (
                  <span className="text-[#57534E]">
                    Add <strong className="font-semibold text-[#1C1917] tabular-nums">{formatCurrency(amountToFreeDelivery)}</strong> more for complimentary delivery
                  </span>
                ) : (
                  <span className="font-medium text-[#4D7C0F]">
                    Complimentary delivery unlocked
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E7E5E4]">
                <div
                  className="h-full rounded-full bg-[#4D7C0F] transition-all duration-300"
                  style={{ width: `${freeDeliveryProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-[#E7E5E4]">
                {cart.map((item) => (
                  <li key={item.cartItemId} className="flex gap-4 py-4 first:pt-1">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E7E5E4] bg-[#F5F5F4]">
                      <DishArtwork
                        name={item.name}
                        category={item.category}
                        image={item.image}
                        artworkVariant={item.artworkVariant}
                        artworkAccent={item.artworkAccent}
                        artworkGround={item.artworkGround}
                        compact
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold leading-snug text-[#1C1917]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 rounded p-1 text-[#78716C] hover:text-[#C2410C] transition-colors"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-[#57534E]">
                        {item.selectedSize.label}
                        {item.selectedAddOns.length > 0 &&
                          ` · ${item.selectedAddOns.map((a) => a.label).join(', ')}`}
                      </p>

                      {item.specialInstructions && (
                        <p className="mt-1 text-xs italic text-[#78716C] line-clamp-1">
                          Note: {item.specialInstructions}
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center text-[#57534E] hover:text-[#1C1917]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#1C1917]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center text-[#57534E] hover:text-[#1C1917]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#1C1917]">
                          {formatCurrency(getCartItemLineTotal(item))}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code Form */}
              <div className="mt-4 border-t border-[#E7E5E4] pt-4">
                {promoCode ? (
                  <div className="flex items-center justify-between rounded-lg border border-[#4D7C0F]/30 bg-[#4D7C0F]/5 px-3.5 py-2.5">
                    <div className="flex items-center gap-2 text-xs">
                      <Tag className="h-3.5 w-3.5 text-[#4D7C0F]" strokeWidth={1.75} />
                      <span className="font-semibold text-[#3F6212]">{promoCode}</span>
                      <span className="text-[#57534E]">(10% off applied)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onRemovePromo();
                        setPromoFeedback(null);
                      }}
                      className="text-xs font-medium text-[#57534E] hover:text-[#C2410C]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                    <label htmlFor="promo-code-input" className="block text-xs font-medium text-[#57534E]">
                      Promo code (try <strong className="text-[#1C1917]">WELCOME10</strong>)
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="promo-code-input"
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoFeedback(null);
                        }}
                        placeholder="WELCOME10"
                        className="flex-1 rounded-lg border border-[#E7E5E4] bg-white px-3 py-2 text-sm uppercase text-[#1C1917] placeholder:normal-case placeholder:text-[#78716C] focus:border-[#C2410C] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-lg border border-[#1C1917] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p
                        className={`text-xs ${
                          promoFeedback.ok ? 'text-[#4D7C0F]' : 'text-[#C2410C]'
                        }`}
                      >
                        {promoFeedback.message}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Totals & Checkout CTA */}
            <div className="border-t border-[#E7E5E4] bg-white px-6 py-5">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between text-[#57534E]">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums text-[#1C1917]">{formatCurrency(pricing.subtotal)}</dd>
                </div>
                {pricing.discountAmount > 0 && (
                  <div className="flex justify-between text-[#4D7C0F]">
                    <dt>Discount ({pricing.appliedPromoCode})</dt>
                    <dd className="tabular-nums">−{formatCurrency(pricing.discountAmount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <dt>Delivery Fee</dt>
                  <dd className="tabular-nums text-[#1C1917]">
                    {pricing.deliveryFee === 0 ? 'Free' : formatCurrency(pricing.deliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <dt>Estimated Tax</dt>
                  <dd className="tabular-nums text-[#1C1917]">{formatCurrency(pricing.taxAmount)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#E7E5E4] pt-2.5 text-base font-semibold text-[#1C1917]">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatCurrency(pricing.total)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-5 py-3 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
