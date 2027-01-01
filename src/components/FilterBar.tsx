import { ArrowUpDown, RotateCcw } from 'lucide-react';
import { DIETARY_FILTERS, DISH_CATEGORIES } from '../data/menu';
import { DietaryTag, DishCategory, SortOption } from '../types';

interface FilterBarProps {
  selectedCategory: DishCategory | 'All';
  onCategoryChange: (category: DishCategory | 'All') => void;
  selectedDietary: DietaryTag[];
  onToggleDietary: (tag: DietaryTag) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  resultCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedDietary,
  onToggleDietary,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}: FilterBarProps) {
  return (
    <div className="space-y-4 border-b border-[#E7E5E4] pb-5">
      {/* Row 1: Category Tabs + Sort */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Menu categories"
        >
          {(['All', ...DISH_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'text-[#57534E] hover:bg-[#E7E5E4]/60 hover:text-[#1C1917]'
                }`}
              >
                {category === 'All' ? 'All Dishes' : category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <span className="text-xs text-[#57534E] tabular-nums whitespace-nowrap">
            Showing {resultCount} of {totalCount}
          </span>
          <div className="flex items-center gap-1.5 rounded-md border border-[#E7E5E4] bg-white px-2.5 py-1.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-[#57534E]" strokeWidth={1.75} />
            <label htmlFor="menu-sort-select" className="sr-only">
              Sort menu dishes
            </label>
            <select
              id="menu-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="cursor-pointer bg-transparent text-xs font-medium text-[#1C1917] focus:outline-none whitespace-nowrap"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="prep-asc">Fastest Prep</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 2: Dietary Filter Buttons + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Dietary filters">
          <span className="mr-1 text-xs font-medium text-[#57534E]">Dietary:</span>
          {DIETARY_FILTERS.map((tag) => {
            const active = selectedDietary.includes(tag);
            const activeColor =
              tag === 'Spicy'
                ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#C2410C]'
                : 'border-[#4D7C0F] bg-[#4D7C0F]/10 text-[#3F6212]';
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleDietary(tag)}
                className={`whitespace-nowrap shrink-0 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                  active
                    ? activeColor
                    : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#1C1917]/30 hover:text-[#1C1917]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2410C] hover:text-[#9A3412] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
