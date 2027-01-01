import { useEffect } from 'react';
import { ArrowLeft, Check, RotateCw } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ORDER_STATUS_STEPS } from '../data/menu';
import { Order, OrderStatusStep } from '../types';
import { formatCurrency, getCartItemLineTotal } from '../utils/pricing';

interface OrderTrackerPageProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatusStep) => void;
  onReorder: (order: Order) => void;
}

export function OrderTrackerPage({
  orders,
  onUpdateStatus,
  onReorder,
}: OrderTrackerPageProps) {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);

  const currentStepIndex = order
    ? ORDER_STATUS_STEPS.findIndex((step) => step.id === order.status)
    : -1;

  // Gently advance newly placed orders after a few seconds to demonstrate live tracking
  useEffect(() => {
    if (!order || order.status === 'completed') return;
    if (order.status !== 'confirmed') return;
    const timer = window.setTimeout(() => {
      onUpdateStatus(order.id, 'preparing');
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [order, onUpdateStatus]);

  if (!order) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-[#1C1917]">Order not found</h1>
        <p className="mt-2 text-sm text-[#57534E]">
          We could not find an order matching that ID in your browser history.
        </p>
        <Link
          to="/orders"
          className="mt-6 inline-flex rounded-lg bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#C2410C] transition-colors"
        >
          View Order History
        </Link>
      </section>
    );
  }

  const isPickup = order.customer.fulfillment === 'pickup';
  const placedAt = new Date(order.createdAt).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const handleAdvanceStatus = () => {
    const nextStep = ORDER_STATUS_STEPS[currentStepIndex + 1];
    if (nextStep) {
      onUpdateStatus(order.id, nextStep.id);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Link
        to="/orders"
        className="inline-flex items-center gap-1.5 text-sm text-[#57534E] hover:text-[#1C1917] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        All Orders
      </Link>

      {/* Confirmation Banner */}
      <div className="mt-4 rounded-xl border border-[#E7E5E4] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#4D7C0F]">
              Order Confirmed · {isPickup ? 'Kitchen Pickup' : 'Delivery'}
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-[#1C1917]">
              Thank you, {order.customer.fullName.split(' ')[0]}
            </h1>
            <p className="mt-2 text-sm text-[#57534E]">
              Order <strong className="font-semibold text-[#1C1917] tabular-nums">{order.id}</strong> placed on {placedAt}. Estimated {isPickup ? 'pickup' : 'arrival'}:{' '}
              <strong className="font-semibold text-[#1C1917]">{order.estimatedReadyText}</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onReorder(order);
              navigate('/');
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-4 py-2 text-xs font-medium text-[#1C1917] hover:border-[#1C1917]/30 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCw className="h-3.5 w-3.5" strokeWidth={1.75} />
            Reorder Dishes
          </button>
        </div>

        {/* Step-by-Step Status Tracker */}
        <div className="mt-8 border-t border-[#E7E5E4] pt-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">
              Live Order Progress
            </h2>
            {currentStepIndex < ORDER_STATUS_STEPS.length - 1 && (
              <button
                type="button"
                onClick={handleAdvanceStatus}
                className="text-xs font-medium text-[#C2410C] hover:text-[#9A3412] transition-colors whitespace-nowrap"
              >
                Advance Demo Stage
              </button>
            )}
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-5">
            {ORDER_STATUS_STEPS.map((step, index) => {
              const completed = index < currentStepIndex;
              const current = index === currentStepIndex;
              const label =
                step.id === 'out_for_delivery' && isPickup
                  ? 'Ready for Pickup'
                  : step.id === 'completed' && isPickup
                    ? 'Picked Up'
                    : step.label;
              const detail = isPickup ? step.pickupDetail : step.deliveryDetail;

              return (
                <li
                  key={step.id}
                  className={`flex flex-col rounded-lg border p-4 transition-colors ${
                    current
                      ? 'border-[#C2410C] bg-[#C2410C]/5'
                      : completed
                        ? 'border-[#4D7C0F]/35 bg-[#4D7C0F]/5'
                        : 'border-[#E7E5E4] bg-[#FAF9F6]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                        completed
                          ? 'bg-[#4D7C0F] text-white'
                          : current
                            ? 'bg-[#C2410C] text-white'
                            : 'border border-[#D6D3D1] bg-white text-[#78716C]'
                      }`}
                    >
                      {completed ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : index + 1}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        current
                          ? 'text-[#C2410C]'
                          : completed
                            ? 'text-[#4D7C0F]'
                            : 'text-[#78716C]'
                      }`}
                    >
                      {completed ? 'Done' : current ? 'Current' : 'Upcoming'}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#1C1917]">{label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{detail}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Receipt & Destination */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="rounded-xl border border-[#E7E5E4] bg-white p-6 md:col-span-7">
          <h2 className="font-display text-xl font-semibold text-[#1C1917]">Receipt Summary</h2>
          <ul className="mt-4 divide-y divide-[#E7E5E4]">
            {order.items.map((item) => (
              <li key={item.cartItemId} className="flex items-start justify-between gap-4 py-3 text-sm">
                <div>
                  <p className="font-medium text-[#1C1917]">
                    <span className="tabular-nums text-[#57534E]">{item.quantity}×</span> {item.name}
                  </p>
                  <p className="text-xs text-[#78716C]">
                    {item.selectedSize.label}
                    {item.selectedAddOns.length > 0 &&
                      ` · ${item.selectedAddOns.map((a) => a.label).join(', ')}`}
                  </p>
                  {item.specialInstructions && (
                    <p className="mt-0.5 text-xs italic text-[#78716C]">
                      Note: {item.specialInstructions}
                    </p>
                  )}
                </div>
                <span className="tabular-nums font-medium text-[#1C1917] shrink-0">
                  {formatCurrency(getCartItemLineTotal(item))}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-[#E7E5E4] pt-4 text-sm">
            <div className="flex justify-between text-[#57534E]">
              <dt>Subtotal</dt>
              <dd className="tabular-nums text-[#1C1917]">{formatCurrency(order.pricing.subtotal)}</dd>
            </div>
            {order.pricing.discountAmount > 0 && (
              <div className="flex justify-between text-[#4D7C0F]">
                <dt>Promo ({order.pricing.appliedPromoCode})</dt>
                <dd className="tabular-nums">−{formatCurrency(order.pricing.discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[#57534E]">
              <dt>{isPickup ? 'Pickup Fee' : 'Delivery Fee'}</dt>
              <dd className="tabular-nums text-[#1C1917]">
                {order.pricing.deliveryFee === 0
                  ? 'Free'
                  : formatCurrency(order.pricing.deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between text-[#57534E]">
              <dt>Tax</dt>
              <dd className="tabular-nums text-[#1C1917]">{formatCurrency(order.pricing.taxAmount)}</dd>
            </div>
            <div className="flex justify-between border-t border-[#E7E5E4] pt-3 text-base font-semibold text-[#1C1917]">
              <dt>Total Paid</dt>
              <dd className="tabular-nums">{formatCurrency(order.pricing.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6 rounded-xl border border-[#E7E5E4] bg-white p-6 md:col-span-5">
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">
              {isPickup ? 'Pickup Location' : 'Delivery Address'}
            </h3>
            {isPickup ? (
              <p className="mt-1.5 text-sm text-[#1C1917]">
                FoodieHub Kitchen<br />
                418 Mercer Lane, Suite B
              </p>
            ) : (
              <p className="mt-1.5 text-sm text-[#1C1917]">
                {order.customer.streetAddress}
                {order.customer.apartment ? `, ${order.customer.apartment}` : ''}
                <br />
                {order.customer.city}, {order.customer.postalCode}
              </p>
            )}
            {order.customer.deliveryNotes && (
              <p className="mt-1.5 text-xs italic text-[#78716C]">
                “{order.customer.deliveryNotes}”
              </p>
            )}
          </div>

          <div className="border-t border-[#E7E5E4] pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">Contact</h3>
            <p className="mt-1.5 text-sm text-[#1C1917]">{order.customer.fullName}</p>
            <p className="text-xs text-[#57534E]">{order.customer.email}</p>
            <p className="text-xs text-[#57534E] tabular-nums">{order.customer.phone}</p>
          </div>

          <div className="border-t border-[#E7E5E4] pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">Payment</h3>
            <p className="mt-1.5 text-sm text-[#1C1917] tabular-nums">
              Card ending in •••• {order.customer.cardNumberLast4}
            </p>
            <p className="text-xs text-[#78716C]">Demo transaction · No charge incurred</p>
          </div>
        </div>
      </div>
    </section>
  );
}
