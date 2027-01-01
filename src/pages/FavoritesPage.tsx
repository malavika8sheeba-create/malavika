import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DishCard } from '../components/DishCard';
import { MENU_DISHES } from '../data/menu';
import { Dish } from '../types';

interface FavoritesPageProps {
  favorites: string[];
  onToggleFavorite: (dishId: string) => void;
  onQuickView: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
}

export function FavoritesPage({
  favorites,
  onToggleFavorite,
  onQuickView,
  onQuickAdd,
}: FavoritesPageProps) {
  const savedDishes = MENU_DISHES.filter((dish) => favorites.includes(dish.id));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#E7E5E4] pb-6">
        <p className="text-xs font-medium tracking-wide text-[#57534E]">Personal List</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
          Saved Favorites
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          {savedDishes.length === 0
            ? 'Tap the heart on any dish to keep it here for quick reordering.'
            : `${savedDishes.length} saved dish${savedDishes.length === 1 ? '' : 'es'} ready to add to your bag.`}
        </p>
      </div>

      {savedDishes.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D6D3D1] bg-white px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E]">
            <Heart className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#1C1917]">
            No favorites saved yet
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#57534E]">
            Build your personal menu of go-to starters, mains, and desserts.
          </p>
          <Link
            to="/"
            className="mt-6 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors"
          >
            Explore the Menu
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {savedDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onQuickView={onQuickView}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
}
