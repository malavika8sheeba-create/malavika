import truffleRisottoImg from '../assets/images/dish_truffle_risotto_1798784043554.jpg';
import misoSalmonImg from '../assets/images/dish_miso_salmon_1798784044879.jpg';
import burrataFlatbreadImg from '../assets/images/dish_burrata_flatbread_1798784042597.jpg';
import harissaCauliflowerImg from '../assets/images/dish_harissa_cauliflower_1798784043083.jpg';
import dandanNoodlesImg from '../assets/images/dish_dandan_noodles_1798784045209.jpg';
import chocolateTartImg from '../assets/images/dish_chocolate_tart_1798784043473.jpg';
import {
  AddOnOption,
  DietaryTag,
  Dish,
  DishCategory,
  OrderStatusStep,
  PromoCode,
  SizeOption,
} from '../types';

export const DISH_CATEGORIES: readonly DishCategory[] = [
  'Starters',
  'Mains',
  'Pasta & Noodles',
  'Wood-Fired',
  'Desserts',
] as const;

export const DIETARY_FILTERS: readonly DietaryTag[] = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Spicy',
] as const;

export const PROMO_CODES: Record<string, PromoCode> = {
  WELCOME10: {
    code: 'WELCOME10',
    description: '10% off your first FoodieHub order',
    discountPercent: 10,
  },
};

export const FREE_DELIVERY_THRESHOLD = 45;
export const STANDARD_DELIVERY_FEE = 4.95;
export const TAX_RATE = 0.085;

export const DELIVERY_TIME_SLOTS: readonly string[] = [
  'ASAP (30–40 min)',
  'Today, 6:00 PM – 6:30 PM',
  'Today, 6:30 PM – 7:00 PM',
  'Today, 7:00 PM – 7:30 PM',
  'Today, 7:30 PM – 8:00 PM',
  'Today, 8:00 PM – 8:30 PM',
] as const;

export const PICKUP_TIME_SLOTS: readonly string[] = [
  'ASAP (15–20 min)',
  'Today, 5:45 PM',
  'Today, 6:15 PM',
  'Today, 6:45 PM',
  'Today, 7:15 PM',
  'Today, 7:45 PM',
] as const;

export const ORDER_STATUS_STEPS: {
  id: OrderStatusStep;
  label: string;
  deliveryDetail: string;
  pickupDetail: string;
}[] = [
  {
    id: 'confirmed',
    label: 'Order Confirmed',
    deliveryDetail: 'Received by our kitchen and ticketed for preparation.',
    pickupDetail: 'Received by our kitchen and scheduled for pickup.',
  },
  {
    id: 'preparing',
    label: 'Chef Preparing',
    deliveryDetail: 'Ingredients are being plated fresh to order.',
    pickupDetail: 'Ingredients are being plated fresh to order.',
  },
  {
    id: 'quality_check',
    label: 'Final Check & Packing',
    deliveryDetail: 'Sealed in insulated compostable containers.',
    pickupDetail: 'Ready to be bagged at the kitchen pass.',
  },
  {
    id: 'out_for_delivery',
    label: 'On the Way',
    deliveryDetail: 'Your courier is en route to your address.',
    pickupDetail: 'Awaiting your arrival at the pickup counter.',
  },
  {
    id: 'completed',
    label: 'Delivered',
    deliveryDetail: 'Enjoy your meal from FoodieHub.',
    pickupDetail: 'Picked up — enjoy your meal from FoodieHub.',
  },
];

const STANDARD_MAIN_SIZES: SizeOption[] = [
  { id: 'regular', label: 'Regular', portionNote: 'Single serving', priceDelta: 0 },
  { id: 'large', label: 'Generous', portionNote: '+35% larger portion', priceDelta: 6 },
  { id: 'share', label: 'Table Share', portionNote: 'Serves 2 comfortably', priceDelta: 14 },
];

const STANDARD_STARTER_SIZES: SizeOption[] = [
  { id: 'solo', label: 'Tasting Plate', portionNote: 'Ideal for 1–2', priceDelta: 0 },
  { id: 'table', label: 'Sharing Plate', portionNote: 'Ideal for 3–4', priceDelta: 8 },
];

const STANDARD_DESSERT_SIZES: SizeOption[] = [
  { id: 'slice', label: 'Single Serving', portionNote: '1 plated portion', priceDelta: 0 },
  { id: 'duo', label: 'For Two', portionNote: '2 plated portions', priceDelta: 9 },
];

const SAVORY_ADDONS: AddOnOption[] = [
  { id: 'sourdough', label: 'Charred Country Sourdough', price: 3.5 },
  { id: 'chili-oil', label: 'House Calabrian Chili Oil', price: 2.0 },
  { id: 'herb-salad', label: 'Shaved Fennel & Herb Salad', price: 4.5 },
];

const NOODLE_ADDONS: AddOnOption[] = [
  { id: 'soft-egg', label: '6-Minute Soy-Cured Egg', price: 2.5 },
  { id: 'chili-crisp', label: 'Extra Sichuan Chili Crisp', price: 1.5 },
  { id: 'sesame-greens', label: 'Charred Sesame Bok Choy', price: 4.0 },
];

const DESSERT_ADDONS: AddOnOption[] = [
  { id: 'creme-fraiche', label: 'Vanilla Bean Crème Fraîche', price: 2.5 },
  { id: 'espresso-shot', label: 'Single-Origin Espresso Shot', price: 3.5 },
];

export const MENU_DISHES: Dish[] = [
  {
    id: 'truffle-mushroom-risotto',
    name: 'Wild Mushroom & Black Truffle Risotto',
    category: 'Mains',
    shortDescription: 'Carnaroli rice slowly folded with chanterelles, aged Parmigiano, and black truffle.',
    description:
      'Slow-simmered Italian Carnaroli rice finished with sautéed chanterelle and porcini mushrooms, 24-month Parmigiano-Reggiano, fresh lemon thyme, and shaved black winter truffle.',
    price: 26,
    rating: 4.9,
    reviewCount: 214,
    prepTimeMinutes: 22,
    calories: 640,
    dietaryTags: ['Vegetarian', 'Gluten-Free'],
    featured: true,
    chefNote: 'Signature Course',
    image: truffleRisottoImg,
    keyIngredients: ['Carnaroli rice', 'Chanterelle mushrooms', 'Black truffle', 'Parmigiano-Reggiano', 'Thyme'],
    sizes: STANDARD_MAIN_SIZES,
    addOns: [
      { id: 'extra-truffle', label: 'Extra Shaved Black Truffle', price: 6.5 },
      ...SAVORY_ADDONS,
    ],
  },
  {
    id: 'miso-glazed-salmon',
    name: 'Caramelized Miso-Glazed Salmon',
    category: 'Mains',
    shortDescription: 'Line-caught salmon glazed in white miso over black forbidden rice and bok choy.',
    description:
      'Sustainably sourced Atlantic salmon lacquered with toasted white miso, mirin, and ginger, served over nutty heirloom black rice with charred baby bok choy and toasted white sesame.',
    price: 29,
    rating: 4.9,
    reviewCount: 189,
    prepTimeMinutes: 19,
    calories: 590,
    dietaryTags: ['Gluten-Free'],
    featured: true,
    chefNote: 'House Favorite',
    image: misoSalmonImg,
    keyIngredients: ['Atlantic salmon', 'White miso', 'Black forbidden rice', 'Baby bok choy', 'Sesame'],
    sizes: STANDARD_MAIN_SIZES,
    addOns: [
      { id: 'yuzu-aioli', label: 'Yuzu Kosho Aioli', price: 2.5 },
      { id: 'pickled-ginger', label: 'House Pickled Cucumber & Ginger', price: 3.5 },
      ...NOODLE_ADDONS.slice(0, 1),
    ],
  },
  {
    id: 'burrata-margherita-flatbread',
    name: 'Wood-Fired Burrata Flatbread',
    category: 'Wood-Fired',
    shortDescription: '48-hour sourdough crust with blistered heirloom tomatoes, creamy burrata, and basil.',
    description:
      'Naturally leavened sourdough blistered in our oak-fired oven at 850°F, dressed with San Marzano tomato sauce, roasted yellow and red heirloom tomatoes, torn Pugliese burrata, and Genovese basil.',
    price: 21,
    rating: 4.8,
    reviewCount: 176,
    prepTimeMinutes: 15,
    calories: 710,
    dietaryTags: ['Vegetarian'],
    featured: true,
    chefNote: 'Oak-Fired',
    image: burrataFlatbreadImg,
    keyIngredients: ['Sourdough crust', 'Pugliese burrata', 'Heirloom tomatoes', 'Basil', 'Cold-pressed olive oil'],
    sizes: [
      { id: 'personal', label: '11" Flatbread', portionNote: 'Ideal for 1–2', priceDelta: 0 },
      { id: 'table', label: '14" Sharing', portionNote: 'Ideal for 2–3', priceDelta: 7 },
    ],
    addOns: [
      { id: 'hot-honey', label: 'Calabrian Hot Honey Drizzle', price: 2.5 },
      { id: 'prosciutto', label: '18-Month Prosciutto di Parma', price: 5.5 },
      { id: 'arugula', label: 'Wild Baby Arugula & Lemon', price: 3.0 },
    ],
  },
  {
    id: 'harissa-cauliflower-steak',
    name: 'Harissa-Roasted Cauliflower Steak',
    category: 'Starters',
    shortDescription: 'Charred cauliflower over lemon-tahini swirl with pomegranate and toasted pine nuts.',
    description:
      'Thick-cut cauliflower brushed with smoky rose harissa and roasted until deeply caramelized, plated over silky whipped lemon tahini with ruby pomegranate arils, toasted pine nuts, and flat-leaf parsley.',
    price: 16,
    rating: 4.8,
    reviewCount: 142,
    prepTimeMinutes: 18,
    calories: 380,
    dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Spicy'],
    featured: true,
    chefNote: 'Plant-Forward',
    image: harissaCauliflowerImg,
    keyIngredients: ['Cauliflower', 'Rose harissa', 'Lemon tahini', 'Pomegranate', 'Toasted pine nuts'],
    sizes: STANDARD_STARTER_SIZES,
    addOns: [
      { id: 'warm-pita', label: 'Warm Za’atar Flatbread', price: 3.0 },
      { id: 'extra-tahini', label: 'Side of Herb Tahini', price: 2.0 },
      { id: 'crispy-chickpeas', label: 'Spiced Crispy Chickpeas', price: 2.5 },
    ],
  },
  {
    id: 'sichuan-dandan-noodles',
    name: 'Sichuan Chili Crisp Dan Dan Noodles',
    category: 'Pasta & Noodles',
    shortDescription: 'Springy wheat noodles in aromatic sesame-chili broth with crisp shiitakes and peanuts.',
    description:
      'Hand-pulled noodles tossed in roasted sesame paste, black vinegar, and house-infused Sichuan chili crisp, topped with caramelized shiitake mushrooms, crushed roasted peanuts, scallions, and crisp bok choy.',
    price: 19,
    rating: 4.9,
    reviewCount: 253,
    prepTimeMinutes: 14,
    calories: 560,
    dietaryTags: ['Vegetarian', 'Vegan', 'Spicy'],
    featured: true,
    chefNote: 'Medium-Hot',
    image: dandanNoodlesImg,
    keyIngredients: ['Wheat noodles', 'Shiitake mushrooms', 'Sichuan chili crisp', 'Roasted peanuts', 'Bok choy'],
    sizes: STANDARD_MAIN_SIZES,
    addOns: NOODLE_ADDONS,
  },
  {
    id: 'dark-chocolate-salted-tart',
    name: 'Dark Chocolate & Salted Caramel Tart',
    category: 'Desserts',
    shortDescription: '70% Valrhona ganache over amber caramel in a cocoa sablé shell with flaky sea salt.',
    description:
      'Bittersweet 70% Valrhona dark chocolate ganache layered above burnt-sugar salted caramel inside a crisp roasted cocoa shortcrust, finished with Maldon sea salt flakes and toasted Piedmont hazelnuts.',
    price: 12,
    rating: 4.9,
    reviewCount: 198,
    prepTimeMinutes: 8,
    calories: 450,
    dietaryTags: ['Vegetarian'],
    featured: true,
    chefNote: 'Patisserie',
    image: chocolateTartImg,
    keyIngredients: ['70% Valrhona chocolate', 'Salted caramel', 'Piedmont hazelnuts', 'Maldon sea salt'],
    sizes: STANDARD_DESSERT_SIZES,
    addOns: DESSERT_ADDONS,
  },
  {
    id: 'citrus-hamachi-crudo',
    name: 'Blood Orange & Yuzu Crudo',
    category: 'Starters',
    shortDescription: 'Delicate chilled yellowtail dressed in bright citrus, white soy, and Fresno chili.',
    description:
      'Paper-thin slices of sushi-grade hamachi finished with blood orange segments, yuzu olive oil, shaved radish, flaky sea salt, and whisper-thin Fresno chili for crisp warmth.',
    price: 18,
    rating: 4.7,
    reviewCount: 94,
    prepTimeMinutes: 10,
    calories: 240,
    dietaryTags: ['Gluten-Free', 'Spicy'],
    featured: false,
    artworkVariant: 'citrus-crudo',
    artworkGround: '#F5EFE9',
    artworkAccent: '#C2410C',
    keyIngredients: ['Hamachi', 'Blood orange', 'Yuzu oil', 'Radish', 'Fresno chili'],
    sizes: STANDARD_STARTER_SIZES,
    addOns: [
      { id: 'lotus-chips', label: 'Crispy Lotus Root Chips', price: 3.5 },
      { id: 'avocado', label: 'Diced Hass Avocado', price: 3.0 },
    ],
  },
  {
    id: 'charred-broccolini-almond',
    name: 'Charred Broccolini & Almond Romesco',
    category: 'Starters',
    shortDescription: 'Blistered broccolini stems plated over smoky roasted pepper and almond romesco.',
    description:
      'High-heat blistered baby broccolini dressed with Meyer lemon zest, toasted Marcona almonds, and a velvety house romesco crafted from charred piquillo peppers and sherry vinegar.',
    price: 14,
    rating: 4.6,
    reviewCount: 81,
    prepTimeMinutes: 12,
    calories: 290,
    dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    featured: false,
    artworkVariant: 'charred-broccolini',
    artworkGround: '#F0F3EC',
    artworkAccent: '#4D7C0F',
    keyIngredients: ['Baby broccolini', 'Almond romesco', 'Marcona almonds', 'Meyer lemon'],
    sizes: STANDARD_STARTER_SIZES,
    addOns: SAVORY_ADDONS,
  },
  {
    id: 'saffron-lemon-tagliatelle',
    name: 'Saffron & Brown Butter Tagliatelle',
    category: 'Pasta & Noodles',
    shortDescription: 'Fresh egg ribbons glazed in cultured brown butter, saffron threads, and sage.',
    description:
      'House-cut egg tagliatelle emulsified with golden Kashmiri saffron, nutty browned Normandy butter, crispy fried sage leaves, preserved lemon peel, and toasted pine nuts.',
    price: 23,
    rating: 4.8,
    reviewCount: 127,
    prepTimeMinutes: 16,
    calories: 610,
    dietaryTags: ['Vegetarian'],
    featured: false,
    artworkVariant: 'saffron-tagliatelle',
    artworkGround: '#F6F1E6',
    artworkAccent: '#B45309',
    keyIngredients: ['Fresh tagliatelle', 'Kashmiri saffron', 'Brown butter', 'Crispy sage', 'Preserved lemon'],
    sizes: STANDARD_MAIN_SIZES,
    addOns: [
      { id: 'burrata-half', label: 'Half Ball Fresh Burrata', price: 5.5 },
      ...SAVORY_ADDONS,
    ],
  },
  {
    id: 'herb-roasted-chicken',
    name: 'Tarragon & Lemon Half Chicken',
    category: 'Mains',
    shortDescription: 'Crisp-skinned heritage chicken roasted with garlic confit, baby potatoes, and jus.',
    description:
      'Air-chilled pasture-raised half chicken brined overnight with tarragon and thyme, wood-roasted until crisp and succulent, accompanied by smashed fingerling potatoes and savory pan jus.',
    price: 27,
    rating: 4.8,
    reviewCount: 163,
    prepTimeMinutes: 25,
    calories: 680,
    dietaryTags: ['Gluten-Free'],
    featured: false,
    artworkVariant: 'herb-chicken',
    artworkGround: '#F3EFEA',
    artworkAccent: '#78350F',
    keyIngredients: ['Heritage chicken', 'Tarragon', 'Fingerling potatoes', 'Garlic confit', 'Pan jus'],
    sizes: [
      { id: 'half', label: 'Half Bird', portionNote: 'Serves 1–2', priceDelta: 0 },
      { id: 'whole', label: 'Whole Bird', portionNote: 'Serves 3–4', priceDelta: 18 },
    ],
    addOns: SAVORY_ADDONS,
  },
  {
    id: 'spicy-nduja-flatbread',
    name: 'Charred Honey & Burrata Flatbread',
    category: 'Wood-Fired',
    shortDescription: 'Blistered sourdough with sweet fennel pollen, whipped ricotta, and warm chili honey.',
    description:
      'Wood-fired flatbread layered with whipped sheep’s milk ricotta, melted fontina, roasted sweet shallots, wild thyme, and a bold drizzle of Calabrian chili-infused wildflower honey.',
    price: 20,
    rating: 4.7,
    reviewCount: 109,
    prepTimeMinutes: 14,
    calories: 670,
    dietaryTags: ['Vegetarian', 'Spicy'],
    featured: false,
    artworkVariant: 'herb-burrata',
    artworkGround: '#F4ECE7',
    artworkAccent: '#9A3412',
    keyIngredients: ['Sourdough', 'Whipped ricotta', 'Fontina', 'Shallots', 'Calabrian chili honey'],
    sizes: [
      { id: 'personal', label: '11" Flatbread', portionNote: 'Ideal for 1–2', priceDelta: 0 },
      { id: 'table', label: '14" Sharing', portionNote: 'Ideal for 2–3', priceDelta: 7 },
    ],
    addOns: [
      { id: 'hot-honey', label: 'Extra Calabrian Chili Honey', price: 2.5 },
      { id: 'olives', label: 'Castelvetrano Olives', price: 3.5 },
    ],
  },
  {
    id: 'meyer-lemon-panna-cotta',
    name: 'Meyer Lemon & Olive Oil Panna Cotta',
    category: 'Desserts',
    shortDescription: 'Silky vanilla custard paired with bright Meyer lemon curd and crisp pistachio crumble.',
    description:
      'Delicately set Madagascar vanilla bean panna cotta finished with tart Meyer lemon curd, fruity Sicilian olive oil, crushed Bronte pistachios, and fresh garden mint.',
    price: 11,
    rating: 4.8,
    reviewCount: 118,
    prepTimeMinutes: 6,
    calories: 320,
    dietaryTags: ['Vegetarian', 'Gluten-Free'],
    featured: false,
    artworkVariant: 'lemon-panna-cotta',
    artworkGround: '#F5F4EC',
    artworkAccent: '#4D7C0F',
    keyIngredients: ['Vanilla bean cream', 'Meyer lemon curd', 'Sicilian olive oil', 'Bronte pistachios'],
    sizes: STANDARD_DESSERT_SIZES,
    addOns: DESSERT_ADDONS,
  },
];
