import { useCallback, useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastContainer } from './components/Toast';
import { useFoodieStore } from './hooks/useFoodieStore';
import { CheckoutPage } from './pages/CheckoutPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';
import { OrdersHistoryPage } from './pages/OrdersHistoryPage';
import { OrderTrackerPage } from './pages/OrderTrackerPage';
import { DietaryTag, Dish, DishCategory, SortOption } from './types';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function FoodieHubShell() {
  const store = useFoodieStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DishCategory | 'All'>('All');
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewDish, setQuickViewDish] = useState<Dish | null>(null);

  const handleToggleDietary = useCallback((tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDietary([]);
    setSortBy('featured');
  }, []);

  const handleQuickAdd = useCallback(
    (dish: Dish) => {
      store.addToCart(dish);
    },
    [store],
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1C1917]">
      <ScrollToTop />

      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        favoritesCount={store.favorites.length}
        ordersCount={store.orders.length}
        cartItemCount={store.cartItemCount}
        cartSubtotal={store.cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedDietary={selectedDietary}
                sortBy={sortBy}
                favorites={store.favorites}
                onCategoryChange={setSelectedCategory}
                onToggleDietary={handleToggleDietary}
                onSortChange={setSortBy}
                onResetFilters={handleResetFilters}
                onToggleFavorite={store.toggleFavorite}
                onQuickView={setQuickViewDish}
                onQuickAdd={handleQuickAdd}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={store.favorites}
                onToggleFavorite={store.toggleFavorite}
                onQuickView={setQuickViewDish}
                onQuickAdd={handleQuickAdd}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                cart={store.cart}
                promoCode={store.promoCode}
                onApplyPromo={store.applyPromoCode}
                onRemovePromo={store.removePromoCode}
                onPlaceOrder={store.placeOrder}
              />
            }
          />
          <Route
            path="/orders"
            element={
              <OrdersHistoryPage
                orders={store.orders}
                onReorder={(order) => {
                  store.reorderFromHistory(order);
                  setIsCartOpen(true);
                }}
              />
            }
          />
          <Route
            path="/orders/:orderId"
            element={
              <OrderTrackerPage
                orders={store.orders}
                onUpdateStatus={store.updateOrderStatus}
                onReorder={(order) => {
                  store.reorderFromHistory(order);
                  setIsCartOpen(true);
                }}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={store.cart}
        pricing={store.defaultPricing}
        promoCode={store.promoCode}
        onUpdateQuantity={store.updateCartQuantity}
        onRemoveItem={store.removeFromCart}
        onApplyPromo={store.applyPromoCode}
        onRemovePromo={store.removePromoCode}
      />

      <QuickViewModal
        dish={quickViewDish}
        isFavorite={quickViewDish ? store.favorites.includes(quickViewDish.id) : false}
        onToggleFavorite={store.toggleFavorite}
        onClose={() => setQuickViewDish(null)}
        onAddToCart={store.addToCart}
      />

      <ToastContainer toasts={store.toasts} onDismiss={store.dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <FoodieHubShell />
    </HashRouter>
  );
}
