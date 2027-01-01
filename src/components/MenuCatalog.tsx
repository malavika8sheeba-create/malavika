import { RotateCcw } from 'lucide-react';
import { Dish } from '../types';
import { DishCard } from './DishCard';

interface MenuCatalogProps {
  dishes: Dish[];
  favorites: string[];
  onToggleFavorite: (dishId: string) => void;
  onQuickView: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
  onResetFilters: () => void;
}

export function MenuCatalog({
  dishes,
  favorites,
  onToggleFavorite,
  onQuickView,
  onQuickAdd,
  onResetFilters,
}: MenuCatalogProps) {
  if (dishes.length === 0) {
    return (
      <div className="my-12 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D6D3D1] bg-white px-6 py-16 text-center">
        <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
          No dishes match those filters
        </h3>
        <p className="mt-2 max-w-sm text-sm text-[#57534E]">
          Try broadening your search term or clearing a dietary tag to explore our full 12-course
          menu.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#C2410C] transition-colors"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
          Show All Dishes
        </button>
      </div>
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isFavorite={favorites.includes(dish.id)}
          onToggleFavorite={onToggleFavorite}
          onQuickView={onQuickView}
          onQuickAdd={onQuickAdd}
        />
      ))}
    </div>
  );
}
