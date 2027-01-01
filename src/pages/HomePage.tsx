import { useMemo } from 'react';
import { FilterBar } from '../components/FilterBar';
import { Hero } from '../components/Hero';
import { MenuCatalog } from '../components/MenuCatalog';
import { MENU_DISHES } from '../data/menu';
import { DietaryTag, Dish, DishCategory, SortOption } from '../types';

interface HomePageProps {
  searchQuery: string;
  selectedCategory: DishCategory | 'All';
  selectedDietary: DietaryTag[];
  sortBy: SortOption;
  favorites: string[];
  onCategoryChange: (category: DishCategory | 'All') => void;
  onToggleDietary: (tag: DietaryTag) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onToggleFavorite: (dishId: string) => void;
  onQuickView: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
}

export function HomePage({
  searchQuery,
  selectedCategory,
  selectedDietary,
  sortBy,
  favorites,
  onCategoryChange,
  onToggleDietary,
  onSortChange,
  onResetFilters,
  onToggleFavorite,
  onQuickView,
  onQuickAdd,
}: HomePageProps) {
  const featuredDishes = useMemo(
    () => MENU_DISHES.filter((dish) => dish.featured && dish.image),
    [],
  );

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = MENU_DISHES.filter((dish) => {
      if (selectedCategory !== 'All' && dish.category !== selectedCategory) {
        return false;
      }

      if (
        selectedDietary.length > 0 &&
        !selectedDietary.every((tag) => dish.dietaryTags.includes(tag))
      ) {
        return false;
      }

      if (query) {
        const haystack = [
          dish.name,
          dish.category,
          dish.shortDescription,
          dish.description,
          ...dish.dietaryTags,
          ...dish.keyIngredients,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      }

      return true;
    });

    const sorted = [...matches];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'prep-asc':
        sorted.sort((a, b) => a.prepTimeMinutes - b.prepTimeMinutes);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [searchQuery, selectedCategory, selectedDietary, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' || selectedDietary.length > 0 || searchQuery.trim().length > 0;

  const handleOrderNow = () => {
    const section = document.getElementById('menu-catalog');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <Hero
        featuredDishes={featuredDishes}
        onOrderNow={handleOrderNow}
        onSelectDish={onQuickView}
      />

      <section
        id="menu-catalog"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-10 pb-8 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1C1917]">
              Seasonal Menu
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Select any dish to adjust portion size, add pairings, or leave kitchen notes.
            </p>
          </div>
          {searchQuery.trim() && (
            <p className="text-xs text-[#57534E]">
              Results for <strong className="font-semibold text-[#1C1917]">“{searchQuery.trim()}”</strong>
            </p>
          )}
        </div>

        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
          selectedDietary={selectedDietary}
          onToggleDietary={onToggleDietary}
          sortBy={sortBy}
          onSortChange={onSortChange}
          resultCount={filteredDishes.length}
          totalCount={MENU_DISHES.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={onResetFilters}
        />

        <MenuCatalog
          dishes={filteredDishes}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onQuickView={onQuickView}
          onQuickAdd={onQuickAdd}
          onResetFilters={onResetFilters}
        />
      </section>
    </div>
  );
}
