import { ArrowDownRight } from 'lucide-react';
import { Dish } from '../types';
import { formatCurrency } from '../utils/pricing';
import { DishArtwork } from './DishArtwork';

interface HeroProps {
  featuredDishes: Dish[];
  onOrderNow: () => void;
  onSelectDish: (dish: Dish) => void;
}

export function Hero({ featuredDishes, onOrderNow, onSelectDish }: HeroProps) {
  const leadDish = featuredDishes[0];
  const secondaryDishes = featuredDishes.slice(1, 3);

  return (
    <section className="border-b border-[#E7E5E4] bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-10">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#57534E]">
              Seasonal Kitchen · Delivered Warm
            </p>
            <h1
              className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C1917] sm:text-[2.75rem]"
              style={{ textWrap: 'balance' }}
            >
              Chef-crafted dishes, ordered without clutter.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#57534E]">
              Twelve thoughtfully composed courses made to order from small-farm produce,
              wood-fired sourdough, and house sauces. Filter by diet and check out in under a
              minute.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
            >
              Order Now
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <span className="text-xs text-[#57534E]">
              Free delivery over $45 · Code <strong className="font-semibold text-[#1C1917]">WELCOME10</strong>
            </span>
          </div>
        </div>

        {/* Right Featured Dishes Split */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
          {leadDish && (
            <button
              type="button"
              onClick={() => onSelectDish(leadDish)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E7E5E4] bg-white text-left sm:col-span-7 sm:aspect-auto sm:min-h-[260px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
            >
              <DishArtwork
                name={leadDish.name}
                category={leadDish.category}
                image={leadDish.image}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-xs text-white/80">
                  {leadDish.chefNote ?? leadDish.category} · {leadDish.prepTimeMinutes} min
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-lg font-medium leading-snug text-white">
                    {leadDish.name}
                  </h2>
                  <span className="tabular-nums text-sm font-semibold text-white shrink-0">
                    {formatCurrency(leadDish.price)}
                  </span>
                </div>
              </div>
            </button>
          )}

          <div className="grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1">
            {secondaryDishes.map((dish) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => onSelectDish(dish)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E7E5E4] bg-white text-left sm:aspect-[16/9] lg:min-h-[122px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
              >
                <DishArtwork
                  name={dish.name}
                  category={dish.category}
                  image={dish.image}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-sm font-medium leading-tight line-clamp-1">
                      {dish.name}
                    </span>
                    <span className="tabular-nums text-xs font-semibold shrink-0">
                      {formatCurrency(dish.price)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
