export type DishCategory =
  | 'Starters'
  | 'Mains'
  | 'Pasta & Noodles'
  | 'Wood-Fired'
  | 'Desserts';

export type DietaryTag =
  | 'Vegetarian'
  | 'Vegan'
  | 'Gluten-Free'
  | 'Spicy';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'prep-asc'
  | 'rating-desc';

export type FulfillmentMethod = 'delivery' | 'pickup';

export type OrderStatusStep =
  | 'confirmed'
  | 'preparing'
  | 'quality_check'
  | 'out_for_delivery'
  | 'completed';

export type ArtworkVariant =
  | 'herb-burrata'
  | 'citrus-crudo'
  | 'saffron-tagliatelle'
  | 'herb-chicken'
  | 'charred-broccolini'
  | 'lemon-panna-cotta';

export interface SizeOption {
  id: string;
  label: string;
  portionNote: string;
  priceDelta: number;
}

export interface AddOnOption {
  id: string;
  label: string;
  price: number;
}

export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  shortDescription: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  prepTimeMinutes: number;
  calories: number;
  dietaryTags: DietaryTag[];
  featured: boolean;
  chefNote?: string;
  image?: string;
  artworkVariant?: ArtworkVariant;
  artworkAccent?: string;
  artworkGround?: string;
  keyIngredients: string[];
  sizes: SizeOption[];
  addOns: AddOnOption[];
}

export interface CartItem {
  cartItemId: string;
  dishId: string;
  name: string;
  category: DishCategory;
  unitBasePrice: number;
  image?: string;
  artworkVariant?: ArtworkVariant;
  artworkAccent?: string;
  artworkGround?: string;
  selectedSize: SizeOption;
  selectedAddOns: AddOnOption[];
  specialInstructions: string;
  quantity: number;
}

export interface PromoCode {
  code: string;
  description: string;
  discountPercent: number;
}

export interface OrderPricing {
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  taxAmount: number;
  total: number;
  appliedPromoCode: string | null;
}

export interface CheckoutFormData {
  fulfillment: FulfillmentMethod;
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  apartment: string;
  city: string;
  postalCode: string;
  timeSlot: string;
  deliveryNotes: string;
  cardName: string;
  cardNumberLast4: string;
  cardExpiry: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatusStep;
  items: CartItem[];
  pricing: OrderPricing;
  customer: CheckoutFormData;
  estimatedReadyText: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  detail?: string;
}
