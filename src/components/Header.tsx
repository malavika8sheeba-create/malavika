import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { DISH_CATEGORIES } from '../data/menu';
import { DishCategory } from '../types';
import { formatCurrency } from '../utils/pricing';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: DishCategory | 'All';
  onCategoryChange: (category: DishCategory | 'All') => void;
  favoritesCount: number;
  ordersCount: number;
  cartItemCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  favoritesCount,
  ordersCount,
  cartItemCount,
  cartSubtotal,
  onOpenCart,
}: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleCategorySelect = (value: string) => {
    onCategoryChange(value as DishCategory | 'All');
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      const el = document.getElementById('menu-catalog');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-sm transition-colors duration-150 pb-0.5 ${
      active
        ? 'text-[#1C1917] font-medium border-b border-[#C2410C]'
        : 'text-[#57534E] hover:text-[#1C1917]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] rounded-sm"
        >
          FoodieHub
        </Link>

        {/* Integrated Search & Category Filter (Desktop/Tablet) */}
        <div className="hidden md:flex flex-1 max-w-xl items-center rounded-lg border border-[#E7E5E4] bg-white focus-within:border-[#C2410C] focus-within:ring-1 focus-within:ring-[#C2410C]/30 transition-colors">
          <div className="relative flex flex-1 items-center">
            <Search
              className="pointer-events-none ml-3.5 h-4 w-4 shrink-0 text-[#57534E]"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder="Search dishes, ingredients, or notes..."
              aria-label="Search menu dishes"
              className="w-full bg-transparent px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="mr-1.5 rounded p-1 text-[#78716C] hover:text-[#1C1917] transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="h-5 w-px bg-[#E7E5E4]" aria-hidden="true" />
          <label htmlFor="header-category-select" className="sr-only">
            Filter by category
          </label>
          <select
            id="header-category-select"
            value={selectedCategory}
            onChange={(e) => handleCategorySelect(e.target.value)}
            className="cursor-pointer bg-transparent py-2 pl-3 pr-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] focus:outline-none whitespace-nowrap"
          >
            <option value="All">All Courses</option>
            {DISH_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Navigation & Cart Action */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <nav className="hidden lg:flex items-center gap-5" aria-label="Primary navigation">
            <Link to="/" className={navLinkClass(location.pathname === '/')}>
              Menu
            </Link>
            <Link to="/orders" className={navLinkClass(location.pathname.startsWith('/orders'))}>
              Orders{ordersCount > 0 ? ` (${ordersCount})` : ''}
            </Link>
          </nav>

          <Link
            to="/favorites"
            aria-label={`Favorites (${favoritesCount} saved)`}
            className={`relative flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
              location.pathname === '/favorites'
                ? 'text-[#C2410C] font-medium'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.75}
              fill={favoritesCount > 0 && location.pathname === '/favorites' ? '#C2410C' : 'none'}
            />
            <span className="hidden sm:inline">Saved</span>
            <span className="tabular-nums text-xs font-semibold text-[#1C1917]">
              {favoritesCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartItemCount} items, subtotal ${formatCurrency(cartSubtotal)}`}
            className="flex items-center gap-2 rounded-lg bg-[#C2410C] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span className="tabular-nums font-semibold">{cartItemCount}</span>
            <span className="hidden sm:inline text-white/60" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline tabular-nums">
              {formatCurrency(cartSubtotal)}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Compact Search Strip */}
      <div className="border-t border-[#E7E5E4] bg-[#FAF9F6] px-4 py-2 md:hidden">
        <div className="flex items-center gap-2 rounded-lg border border-[#E7E5E4] bg-white px-3 py-1.5 focus-within:border-[#C2410C]">
          <Search className="h-4 w-4 shrink-0 text-[#78716C]" strokeWidth={1.75} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder="Search menu..."
            aria-label="Search menu dishes"
            className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="text-[#78716C] hover:text-[#1C1917]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
