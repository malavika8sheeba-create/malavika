import { Heart, Plus, Star } from 'lucide-react';
import { Dish } from '../types';
import { formatCurrency } from '../utils/pricing';
import { DishArtwork } from './DishArtwork';

interface DishCardProps {
  dish: Dish;
  isFavorite: boolean;
  onToggleFavorite: (dishId: string) => void;
  onQuickView: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
}

export function DishCard({
  dish,
  isFavorite,
  onToggleFavorite,
  onQuickView,
  onQuickAdd,
}: DishCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E7E5E4] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Uniform 4:3 Image / Artwork Slot */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E7E5E4] bg-[#F5F5F4]">
        <button
          type="button"
          onClick={() => onQuickView(dish)}
          aria-label={`View details for ${dish.name}`}
          className="h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C2410C]"
        >
          <DishArtwork
            name={dish.name}
            category={dish.category}
            image={dish.image}
            artworkVariant={dish.artworkVariant}
            artworkAccent={dish.artworkAccent}
            artworkGround={dish.artworkGround}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(dish.id)}
          aria-label={isFavorite ? `Remove ${dish.name} from favorites` : `Save ${dish.name} to favorites`}
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1C1917] shadow-sm transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isFavorite ? 'fill-[#C2410C] text-[#C2410C]' : 'text-[#57534E]'
            }`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      {/* Content Block */}
      <div className="flex flex-1 flex-col p-5">
        {/* Quiet Unboxed Metadata Line */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
          <span className="truncate">
            {dish.category}
            {dish.dietaryTags.length > 0 && (
              <>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span
                  className={
                    dish.dietaryTags.includes('Spicy') &&
                    !dish.dietaryTags.includes('Vegetarian') &&
                    !dish.dietaryTags.includes('Vegan')
                      ? 'font-medium text-[#C2410C]'
                      : 'font-medium text-[#4D7C0F]'
                  }
                >
                  {dish.dietaryTags.join(' / ')}
                </span>
              </>
            )}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#1C1917] tabular-nums shrink-0">
            <Star className="h-3.5 w-3.5 fill-[#C2410C] text-[#C2410C]" strokeWidth={1.5} />
            {dish.rating.toFixed(1)}
          </span>
        </div>

        {/* Title & Description */}
        <button
          type="button"
          onClick={() => onQuickView(dish)}
          className="mt-2 text-left focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-display text-lg font-semibold leading-snug text-[#1C1917] group-hover:text-[#C2410C] transition-colors">
            {dish.name}
          </h3>
        </button>

        <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] line-clamp-2">
          {dish.shortDescription}
        </p>

        {/* Specs line */}
        <p className="mt-3 text-xs text-[#78716C] tabular-nums">
          {dish.prepTimeMinutes} min prep
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          {dish.calories} kcal
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          {dish.reviewCount} reviews
        </p>

        {/* Footer Price + Actions */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E7E5E4] pt-4 mt-4">
          <span className="text-base font-semibold text-[#1C1917] tabular-nums">
            {formatCurrency(dish.price)}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickView(dish)}
              className="rounded-md px-2.5 py-2 text-xs font-medium text-[#57534E] hover:bg-[#F5F5F4] hover:text-[#1C1917] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(dish)}
              className="inline-flex items-center gap-1 rounded-md bg-[#1C1917] px-3 py-2 text-xs font-medium text-white hover:bg-[#C2410C] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
