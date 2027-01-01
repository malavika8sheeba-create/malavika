import { ArrowRight, Receipt, RotateCw } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ORDER_STATUS_STEPS } from '../data/menu';
import { Order } from '../types';
import { formatCurrency } from '../utils/pricing';

interface OrdersHistoryPageProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrdersHistoryPage({ orders, onReorder }: OrdersHistoryPageProps) {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#E7E5E4] pb-6">
        <p className="text-xs font-medium tracking-wide text-[#57534E]">Saved Locally</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
          Order History
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Review past orders, inspect live status trackers, or add favorites back to your bag.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D6D3D1] bg-white px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E]">
            <Receipt className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#1C1917]">
            No orders placed yet
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#57534E]">
            Once you complete checkout, your receipt and live order tracker will appear here.
          </p>
          <Link
            to="/"
            className="mt-6 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors"
          >
            Start an Order
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((order) => {
            const stepMeta = ORDER_STATUS_STEPS.find((s) => s.id === order.status);
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
            const formattedDate = new Date(order.createdAt).toLocaleString('en-US', {
              dateStyle: 'medium',
              timeStyle: 'short',
            });

            return (
              <li
                key={order.id}
                className="flex flex-col gap-4 rounded-xl border border-[#E7E5E4] bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-semibold text-[#1C1917] tabular-nums">{order.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formattedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#4D7C0F]">
                      {stepMeta?.label ?? 'Confirmed'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#1C1917]">
                    {order.items.map((item) => `${item.quantity}× ${item.name}`).join(', ')}
                  </p>
                  <p className="mt-1 text-xs text-[#78716C] tabular-nums">
                    {itemCount} item{itemCount === 1 ? '' : 's'} ·{' '}
                    {order.customer.fulfillment === 'pickup' ? 'Pickup' : 'Delivery'} ·{' '}
                    <strong className="font-semibold text-[#1C1917]">
                      {formatCurrency(order.pricing.total)}
                    </strong>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onReorder(order);
                      navigate('/');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:border-[#1C1917]/30 transition-colors"
                  >
                    <RotateCw className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Reorder
                  </button>
                  <Link
                    to={`/orders/${order.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C1917] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#C2410C] transition-colors"
                  >
                    Track Order
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
