import { FormEvent, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Lock, MapPin, ShoppingBag, Store, Tag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { DishArtwork } from '../components/DishArtwork';
import { DELIVERY_TIME_SLOTS, PICKUP_TIME_SLOTS } from '../data/menu';
import { CartItem, CheckoutFormData, FulfillmentMethod, Order } from '../types';
import { calculateOrderPricing, formatCurrency, getCartItemLineTotal } from '../utils/pricing';

interface CheckoutPageProps {
  cart: CartItem[];
  promoCode: string | null;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onRemovePromo: () => void;
  onPlaceOrder: (customer: CheckoutFormData, fulfillment: FulfillmentMethod) => Order;
}

export function CheckoutPage({
  cart,
  promoCode,
  onApplyPromo,
  onRemovePromo,
  onPlaceOrder,
}: CheckoutPageProps) {
  const navigate = useNavigate();
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('delivery');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [timeSlot, setTimeSlot] = useState<string>(DELIVERY_TIME_SLOTS[0]);
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const pricing = useMemo(
    () => calculateOrderPricing(cart, promoCode, fulfillment),
    [cart, promoCode, fulfillment],
  );

  const timeSlots = fulfillment === 'delivery' ? DELIVERY_TIME_SLOTS : PICKUP_TIME_SLOTS;

  const handleFulfillmentChange = (next: FulfillmentMethod) => {
    setFulfillment(next);
    setTimeSlot(next === 'delivery' ? DELIVERY_TIME_SLOTS[0] : PICKUP_TIME_SLOTS[0]);
  };

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onApplyPromo(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please complete your contact details.');
      return;
    }

    if (fulfillment === 'delivery' && (!streetAddress.trim() || !city.trim() || !postalCode.trim())) {
      setErrorMessage('Please enter your delivery street address, city, and postal code.');
      return;
    }

    const digits = cardNumber.replace(/\D/g, '');
    if (!cardName.trim() || digits.length < 12 || cardExpiry.length < 4 || cardCvc.trim().length < 3) {
      setErrorMessage('Please enter valid mock payment details to place your order.');
      return;
    }

    const order = onPlaceOrder(
      {
        fulfillment,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        streetAddress: streetAddress.trim(),
        apartment: apartment.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        timeSlot,
        deliveryNotes: deliveryNotes.trim(),
        cardName: cardName.trim(),
        cardNumberLast4: digits.slice(-4),
        cardExpiry: cardExpiry.trim(),
      },
      fulfillment,
    );

    navigate(`/orders/${order.id}`);
  };

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#57534E]">
          <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold text-[#1C1917]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Add dishes from the menu before proceeding to checkout.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors"
        >
          Return to Menu
        </Link>
      </section>
    );
  }

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#C2410C] focus:outline-none focus:ring-1 focus:ring-[#C2410C]/30';

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#57534E] hover:text-[#1C1917] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Menu
        </Link>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
          Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Form Column */}
        <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-7">
          {/* Fulfillment Toggle */}
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">
              1. Fulfillment Method
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3" role="group" aria-label="Fulfillment method">
              <button
                type="button"
                aria-pressed={fulfillment === 'delivery'}
                onClick={() => handleFulfillmentChange('delivery')}
                className={`flex items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors ${
                  fulfillment === 'delivery'
                    ? 'border-[#C2410C] bg-[#C2410C]/5 text-[#1C1917]'
                    : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#1C1917]/30'
                }`}
              >
                <MapPin className="h-5 w-5 shrink-0 text-[#C2410C]" strokeWidth={1.75} />
                <div>
                  <span className="block text-sm font-semibold text-[#1C1917]">Delivery</span>
                  <span className="block text-xs text-[#57534E]">30–40 min</span>
                </div>
              </button>

              <button
                type="button"
                aria-pressed={fulfillment === 'pickup'}
                onClick={() => handleFulfillmentChange('pickup')}
                className={`flex items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors ${
                  fulfillment === 'pickup'
                    ? 'border-[#C2410C] bg-[#C2410C]/5 text-[#1C1917]'
                    : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#1C1917]/30'
                }`}
              >
                <Store className="h-5 w-5 shrink-0 text-[#C2410C]" strokeWidth={1.75} />
                <div>
                  <span className="block text-sm font-semibold text-[#1C1917]">Pickup</span>
                  <span className="block text-xs text-[#57534E]">15–20 min · No fee</span>
                </div>
              </button>
            </div>

            {fulfillment === 'pickup' && (
              <p className="mt-3 text-xs text-[#57534E]">
                Pickup location: <strong className="font-medium text-[#1C1917]">418 Mercer Lane, Suite B</strong>. Walk straight to the pass counter.
              </p>
            )}
          </div>

          {/* Contact & Address */}
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">
              2. Contact & {fulfillment === 'delivery' ? 'Delivery Details' : 'Pickup Window'}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="full-name" className="block text-xs font-medium text-[#57534E]">
                  Full Name
                </label>
                <input
                  id="full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Rostova"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#57534E]">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-[#57534E]">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(415) 555-0194"
                  className={inputClass}
                />
              </div>

              {fulfillment === 'delivery' && (
                <>
                  <div className="sm:col-span-2">
                    <label htmlFor="street-address" className="block text-xs font-medium text-[#57534E]">
                      Street Address
                    </label>
                    <input
                      id="street-address"
                      type="text"
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="742 Valencia Street"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="apartment" className="block text-xs font-medium text-[#57534E]">
                      Apt / Suite (Optional)
                    </label>
                    <input
                      id="apartment"
                      type="text"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      placeholder="Apt 4B"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="city" className="block text-xs font-medium text-[#57534E]">
                        City
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="San Francisco"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="postal-code" className="block text-xs font-medium text-[#57534E]">
                        Postal Code
                      </label>
                      <input
                        id="postal-code"
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="94110"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label htmlFor="time-slot" className="block text-xs font-medium text-[#57534E]">
                  Preferred {fulfillment === 'delivery' ? 'Delivery' : 'Pickup'} Time
                </label>
                <select
                  id="time-slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className={inputClass}
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="delivery-notes" className="block text-xs font-medium text-[#57534E]">
                  {fulfillment === 'delivery' ? 'Drop-off Instructions (Optional)' : 'Pickup Note (Optional)'}
                </label>
                <input
                  id="delivery-notes"
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder={
                    fulfillment === 'delivery'
                      ? 'Leave at front desk, buzz #12...'
                      : 'Add napkins or extra utensil set...'
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Mock Payment */}
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                3. Payment (Demo)
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-[#57534E]">
                <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                Simulated checkout
              </span>
            </div>
            <p className="mt-1 text-xs text-[#78716C]">
              No real card is charged. Enter any mock card details to generate your live order tracker.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="card-name" className="block text-xs font-medium text-[#57534E]">
                  Name on Card
                </label>
                <input
                  id="card-name"
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Elena Rostova"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="card-number" className="block text-xs font-medium text-[#57534E]">
                  Card Number
                </label>
                <div className="relative">
                  <CreditCard className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C] mt-0.5" />
                  <input
                    id="card-number"
                    type="text"
                    inputMode="numeric"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    className={`${inputClass} pl-10 tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="card-expiry" className="block text-xs font-medium text-[#57534E]">
                  Expiration (MM/YY)
                </label>
                <input
                  id="card-expiry"
                  type="text"
                  inputMode="numeric"
                  required
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  placeholder="09/28"
                  className={`${inputClass} tabular-nums`}
                />
              </div>

              <div>
                <label htmlFor="card-cvc" className="block text-xs font-medium text-[#57534E]">
                  Security Code
                </label>
                <input
                  id="card-cvc"
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={4}
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="123"
                  className={`${inputClass} tabular-nums`}
                />
              </div>
            </div>
          </div>

          {errorMessage && (
            <div className="rounded-lg border border-[#C2410C]/40 bg-[#C2410C]/5 px-4 py-3 text-sm text-[#9A3412]">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
          >
            <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
            Place Order · {formatCurrency(pricing.total)}
          </button>
        </form>

        {/* Right Summary Column */}
        <aside className="rounded-xl border border-[#E7E5E4] bg-white p-6 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-display text-xl font-semibold text-[#1C1917]">Order Summary</h2>

          <ul className="mt-4 divide-y divide-[#E7E5E4]">
            {cart.map((item) => (
              <li key={item.cartItemId} className="flex items-start gap-3 py-3.5">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[#E7E5E4] bg-[#F5F5F4]">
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
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#1C1917]">
                    <span className="tabular-nums text-[#57534E]">{item.quantity}×</span> {item.name}
                  </p>
                  <p className="text-xs text-[#78716C]">
                    {item.selectedSize.label}
                    {item.selectedAddOns.length > 0 &&
                      ` · ${item.selectedAddOns.map((a) => a.label).join(', ')}`}
                  </p>
                </div>
                <span className="tabular-nums text-sm font-medium text-[#1C1917] shrink-0">
                  {formatCurrency(getCartItemLineTotal(item))}
                </span>
              </li>
            ))}
          </ul>

          {/* Promo Input */}
          <div className="mt-4 border-t border-[#E7E5E4] pt-4">
            {promoCode ? (
              <div className="flex items-center justify-between rounded-lg border border-[#4D7C0F]/30 bg-[#4D7C0F]/5 px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#3F6212]">
                  <Tag className="h-3.5 w-3.5" />
                  {promoCode} (10% off)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onRemovePromo();
                    setPromoFeedback(null);
                  }}
                  className="text-[#57534E] hover:text-[#C2410C]"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoFeedback(null);
                    }}
                    placeholder="Promo code (WELCOME10)"
                    aria-label="Promo code"
                    className="flex-1 rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3 py-2 text-xs uppercase text-[#1C1917] placeholder:normal-case placeholder:text-[#78716C] focus:border-[#C2410C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handlePromoSubmit}
                    className="rounded-lg border border-[#1C1917] px-3.5 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className={`text-xs ${promoFeedback.ok ? 'text-[#4D7C0F]' : 'text-[#C2410C]'}`}>
                    {promoFeedback.message}
                  </p>
                )}
              </div>
            )}
          </div>

          <dl className="mt-4 space-y-2 border-t border-[#E7E5E4] pt-4 text-sm">
            <div className="flex justify-between text-[#57534E]">
              <dt>Subtotal</dt>
              <dd className="tabular-nums text-[#1C1917]">{formatCurrency(pricing.subtotal)}</dd>
            </div>
            {pricing.discountAmount > 0 && (
              <div className="flex justify-between text-[#4D7C0F]">
                <dt>Promo Discount</dt>
                <dd className="tabular-nums">−{formatCurrency(pricing.discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[#57534E]">
              <dt>{fulfillment === 'pickup' ? 'Pickup Fee' : 'Delivery Fee'}</dt>
              <dd className="tabular-nums text-[#1C1917]">
                {pricing.deliveryFee === 0 ? 'Free' : formatCurrency(pricing.deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between text-[#57534E]">
              <dt>Tax (8.5%)</dt>
              <dd className="tabular-nums text-[#1C1917]">{formatCurrency(pricing.taxAmount)}</dd>
            </div>
            <div className="flex justify-between border-t border-[#E7E5E4] pt-3 text-base font-semibold text-[#1C1917]">
              <dt>Total Due</dt>
              <dd className="tabular-nums">{formatCurrency(pricing.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
