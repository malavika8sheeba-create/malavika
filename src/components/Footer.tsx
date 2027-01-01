import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E7E5E4] bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <span className="font-display text-2xl font-semibold text-[#1C1917]">FoodieHub</span>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534E]">
            Seasonal plates prepared to order from local growers, stone-milled sourdough, and
            house pantry staples.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#1C1917]">Kitchen & Hours</h3>
          <p className="mt-2 text-sm text-[#57534E]">Tuesday – Sunday, 11:30 AM – 10:00 PM</p>
          <p className="mt-1 text-sm text-[#57534E]">418 Mercer Lane, Suite B</p>
          <p className="mt-1 text-sm text-[#78716C]">hello@foodiehub.example</p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#1C1917]">Explore</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-[#57534E]">
            <li>
              <Link to="/" className="hover:text-[#C2410C] transition-colors">
                Full Menu
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:text-[#C2410C] transition-colors">
                Saved Favorites
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-[#C2410C] transition-colors">
                Order History
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E7E5E4] bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#78716C] sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} FoodieHub. All rights reserved.</span>
          <span>Client-side demo · Use promo code WELCOME10 at checkout</span>
        </div>
      </div>
    </footer>
  );
}
