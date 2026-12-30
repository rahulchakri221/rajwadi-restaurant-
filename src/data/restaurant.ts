export const RESTAURANT_INFO = {
  name: 'Rajwadi Restaurant',
  wordmark: 'RAJWADI',
  teluguName: 'రాజ్వది రెస్టారెంట్',
  rating: 4.8,
  reviewCount: 819,
  priceRange: '₹200–400',
  priceReportedBy: 53,
  cuisine: 'Rajasthani & North Indian Pure Veg',
  services: ['Dine-in', 'Drive-through', 'Delivery'],
  addressLine1: 'Opp. Archana Theatre, AC Centre',
  addressLine2: 'Nellore, Andhra Pradesh 524001',
  fullAddress: 'Opp. Archana Theatre, AC Centre, Nellore, Andhra Pradesh 524001',
  plusCode: 'FX4M+72 Nellore, Andhra Pradesh',
  phoneDisplay: '086193 48816',
  phoneTel: '+918619348816',
  website: 'rajwadirestaurants.com',
  websiteUrl: 'https://rajwadirestaurants.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rajwadi+Restaurant+Opp+Archana+Theatre+AC+Centre+Nellore+Andhra+Pradesh+524001',
  hoursStatus: 'Open · Closes 10:30 PM',
  highlights: [
    'Pure Veg & Jain Kitchen',
    'Women-Owned Business',
    'LGBTQ+ Friendly',
    'Fast, Hygienic Service',
  ],
};

export interface HeroSlide {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  focusX: number; // normalized 0..1 focal point for shader DOF sharpness
  focusY: number;
  steamIntensity: number;
  steamOriginX: number;
  steamOriginY: number;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'royal-biryani',
    index: '01',
    title: 'Royal Handi Biryani',
    subtitle: 'Slow-cooked saffron basmati sealed under copper dum with crisp birista, roasted cashews, and star anise.',
    image: '/src/assets/images/hero_royal_biryani_1798618492347.jpg',
    alt: 'Steaming royal Rajasthani vegetable dum biryani in a hammered copper handi',
    focusX: 0.62,
    focusY: 0.56,
    steamIntensity: 0.55,
    steamOriginX: 0.61,
    steamOriginY: 0.50,
  },
  {
    id: 'rajwadi-thali',
    index: '02',
    title: 'Rajwadi Special Thali',
    subtitle: 'A ceremonial brass platter uniting Dal Bati Churma, Rabodi curry, Methi Chaman, butter roti, and masala chaas.',
    image: '/src/assets/images/dish_rajwadi_thali_1798618492394.jpg',
    alt: 'Traditional Rajwadi Special Thali served in gleaming brassware under candlelight',
    focusX: 0.54,
    focusY: 0.58,
    steamIntensity: 0.25,
    steamOriginX: 0.50,
    steamOriginY: 0.45,
  },
  {
    id: 'dal-bati-churma',
    index: '03',
    title: 'Dal Bati Churma',
    subtitle: 'Oven-cracked wheat batis glistening with warm desi ghee beside spiced panchmel dal and almond saffron churma.',
    image: '/src/assets/images/dish_dal_bati_churma_1798618492762.jpg',
    alt: 'Rajasthani Special Dal Bati Churma with clarified ghee and hammered copper bowl',
    focusX: 0.56,
    focusY: 0.54,
    steamIntensity: 0.34,
    steamOriginX: 0.52,
    steamOriginY: 0.36,
  },
];

export type LightingMood = 'candlelight' | 'golden' | 'ember';

export const LIGHTING_MOODS: { id: LightingMood; label: string }[] = [
  { id: 'candlelight', label: 'Candlelight' },
  { id: 'golden', label: 'Golden Hour' },
  { id: 'ember', label: 'Ember Night' },
];

export type MenuCategory = 'All Dishes' | 'Royal Thalis' | 'Biryanis & Curries' | 'Breads & Starters';

export interface FeaturedDish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Dishes'>;
  price: number;
  jainAvailable: boolean;
  note: string;
  description: string;
  image: string;
  alt: string;
}

export const FEATURED_DISHES: FeaturedDish[] = [
  {
    id: 'handi-dum-biryani',
    name: 'Royal Handi Dum Biryani',
    category: 'Biryanis & Curries',
    price: 260,
    jainAvailable: true,
    note: 'House Signature',
    description:
      'Fragrant aged basmati layered with seasonal vegetables, saffron milk, roasted cashews, mint, and whole Rajasthani spices in a sealed handi.',
    image: '/src/assets/images/hero_royal_biryani_1798618492347.jpg',
    alt: 'Royal Handi Dum Biryani served in hammered copper pot',
  },
  {
    id: 'rajwadi-special-thali',
    name: 'Rajwadi Special Thali',
    category: 'Royal Thalis',
    price: 340,
    jainAvailable: true,
    note: 'Guest Favorite',
    description:
      'Our flagship royal platter featuring Dal Bati Churma, Rabodi Curry, Methi Chaman, seasonal sabzi, butter roti, jeera rice, papad, pickle, and chaas.',
    image: '/src/assets/images/dish_rajwadi_thali_1798618492394.jpg',
    alt: 'Rajwadi Special Thali on hammered brass platter',
  },
  {
    id: 'dal-bati-churma',
    name: 'Special Dal Bati Churma',
    category: 'Royal Thalis',
    price: 290,
    jainAvailable: true,
    note: 'Heritage Classic',
    description:
      'Crisp golden batis brushed generously with pure desi ghee, slow-simmered panchmel dal tempered with red chilies, and sweet cardamom-pistachio churma.',
    image: '/src/assets/images/dish_dal_bati_churma_1798618492762.jpg',
    alt: 'Special Dal Bati Churma with melted ghee and panchmel dal',
  },
  {
    id: 'chole-bhatura',
    name: 'Chole Bhatura',
    category: 'Breads & Starters',
    price: 190,
    jainAvailable: false,
    note: 'Varanasi-Style',
    description:
      'Two airy golden puffed bhaturas paired with slow-cooked spiced dark chickpeas, ginger juliennes, pickled red onions, and fresh lime.',
    image: '/src/assets/images/dish_chole_bhatura_1798618495411.jpg',
    alt: 'Puffed golden Chole Bhatura with spiced chickpea curry',
  },
  {
    id: 'methi-chaman',
    name: 'Methi Chaman & Special Curry',
    category: 'Biryanis & Curries',
    price: 240,
    jainAvailable: true,
    note: 'Most Praised',
    description:
      'Velvety fenugreek and cottage cheese gravy finished with cream and saffron butter alongside our house-spiced Rajwadi Special Curry.',
    image: '/src/assets/images/dish_methi_chaman_1798618495149.jpg',
    alt: 'Methi Chaman emerald curry and Rajwadi Special Curry in brass bowls',
  },
  {
    id: 'ooty-tomato-soup',
    name: 'Ooty Tomato Soup',
    category: 'Breads & Starters',
    price: 120,
    jainAvailable: true,
    note: 'Comfort Starter',
    description:
      'Silky slow-roasted mountain tomato bisque balanced with warm herbs, fresh cream swirl, charred cherry tomatoes, and crisp garlic croutons.',
    image: '/src/assets/images/dish_ooty_soup_1798618494618.jpg',
    alt: 'Steaming Ooty Tomato Soup with herb croutons and cream swirl',
  },
];

export interface LedgerItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Dishes'>;
  price: number;
  description: string;
  jainAvailable: boolean;
}

export const LEDGER_MENU_ITEMS: LedgerItem[] = [
  {
    id: 'any-5-combo-thali',
    name: 'Any 5 Combo Thali',
    category: 'Royal Thalis',
    price: 260,
    description: 'Curate your own feast with any five house curries, breads, rice, and dessert.',
    jainAvailable: true,
  },
  {
    id: 'rabodi-curry',
    name: 'Rabodi Curry',
    category: 'Biryanis & Curries',
    price: 230,
    description: 'Traditional sun-dried Rajasthani corn-flour papad simmered in tangy spiced yogurt gravy.',
    jainAvailable: true,
  },
  {
    id: 'rajwadi-special-curry',
    name: 'Rajwadi Special Curry',
    category: 'Biryanis & Curries',
    price: 250,
    description: 'Signature royal house gravy slow-cooked with cashews, mild whole spices, and rich butter finish.',
    jainAvailable: true,
  },
  {
    id: 'jain-special-thali',
    name: 'Jain Royal Thali',
    category: 'Royal Thalis',
    price: 320,
    description: 'Prepared without onion, garlic, or root vegetables in our dedicated spotless vegetarian kitchen.',
    jainAvailable: true,
  },
  {
    id: 'gatte-ki-sabzi',
    name: 'Jodhpuri Gatte ki Sabzi',
    category: 'Biryanis & Curries',
    price: 220,
    description: 'Poached gram-flour dumplings folded into silky cumin, asafoetida, and curd gravy.',
    jainAvailable: true,
  },
  {
    id: 'saffron-jeera-biryani',
    name: 'Shahi Paneer Dum Biryani',
    category: 'Biryanis & Curries',
    price: 290,
    description: 'Char-kissed paneer cubes layered with saffron basmati, rose water, mint, and caramelized shallots.',
    jainAvailable: true,
  },
  {
    id: 'butter-roti',
    name: 'Butter Roti (2 Pcs)',
    category: 'Breads & Starters',
    price: 70,
    description: 'Hand-rolled whole wheat tandoor rotis lightly charred and brushed with cultured butter.',
    jainAvailable: true,
  },
  {
    id: 'kesar-masala-chaas',
    name: 'Roasted Cumin Masala Chaas',
    category: 'Breads & Starters',
    price: 65,
    description: 'Chilled churned buttermilk with toasted jeera, black salt, fresh mint, and crisp coriander.',
    jainAvailable: true,
  },
];

export interface CulinaryIdea {
  number: string;
  title: string;
  detail: string;
  timing: string;
}

export const CULINARY_IDEAS: CulinaryIdea[] = [
  {
    number: '01',
    title: 'Copper Handi Dum Pre-Orders',
    detail: 'Reserve whole family-size earthen and copper handi biryanis sealed fresh with dough for evening gatherings and weekend dinners.',
    timing: 'Order 2 hours ahead',
  },
  {
    number: '02',
    title: 'Dedicated Jain & Homely Dining',
    detail: 'Thoughtfully balanced, low-oil Rajasthani and North Indian plates crafted without onion or garlic for business travelers and families.',
    timing: 'Available all day',
  },
  {
    number: '03',
    title: 'Build-Your-Own 5 Combo Thali',
    detail: 'Pair Rabodi Curry, Methi Chaman, Dal Bati, or Chole with hot butter rotis and sweet churma — ideal for first-time guests exploring the menu.',
    timing: 'Lunch & dinner service',
  },
  {
    number: '04',
    title: 'Drive-Through Express Feasts',
    detail: 'Skip the wait opposite Archana Theatre with hot insulated packaging prepared for families on the move across Nellore.',
    timing: 'Ready in 15–20 min',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  rating: number;
  tags: string[];
  quote: string;
  ownerReply?: {
    timeAgo: string;
    text: string;
  };
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'mr-sharma',
    author: 'Mr Sharma',
    meta: 'Local Guide · 121 reviews · 1,833 photos',
    timeAgo: '4 months ago',
    rating: 5,
    tags: ['North Indian', 'Pure Veg'],
    quote:
      'I had a great dining experience at Rajwadi Restaurant! The food was absolutely delicious, deserving of full marks. The service was also excellent, with attentive staff. The ambiance was pleasant, creating a comfortable setting for my meal. I really enjoyed my visit!',
    ownerReply: {
      timeAgo: 'a week ago',
      text: 'Thank you for coming',
    },
  },
  {
    id: 'utsav-bysani',
    author: 'Utsav Bysani',
    meta: '9 reviews · 2 photos',
    timeAgo: '5 months ago',
    rating: 5,
    tags: ['Pure Veg', 'North Indian'],
    quote:
      'I traveled to Nellore on official work and was looking for good veg Jain food. I found this restaurant — hygienic, quality food, tasty and homely. Felt like having a good meal at home, with perfectly balanced spices used in the gravy.',
  },
  {
    id: 'sarath-babu',
    author: 'Sarath Babu',
    meta: 'Local Guide · 18 reviews · 12 photos',
    timeAgo: 'a year ago',
    rating: 5,
    tags: ['North Indian', 'Dal Bati Churma'],
    quote:
      'Excellent taste — really felt very happy to eat chole bhatura here, the exact taste from Varanasi and truly authentic to the north side. I am really glad to share my experience; everyone should try the chole bhatura here at least once!',
  },
];

export const REVIEW_FILTER_TAGS = [
  { label: 'All', count: 819 },
  { label: 'North Indian', count: 17 },
  { label: 'Dal Bati Churma', count: 10 },
  { label: 'Pure Veg', count: 10 },
  { label: 'Methi Chaman', count: 2 },
];

export const RATING_BREAKDOWN = [
  { stars: 5, pct: 86 },
  { stars: 4, pct: 10 },
  { stars: 3, pct: 2 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
];

export const POPULAR_TIMES_WED = [
  { hour: '6 AM', busy: 4, note: 'Closed' },
  { hour: '9 AM', busy: 10, note: 'Quiet · Morning prep' },
  { hour: '12 PM', busy: 68, note: 'Busy · Lunch thali rush' },
  { hour: '1 PM', busy: 86, note: 'Peak · Family dining' },
  { hour: '2 PM', busy: 72, note: 'Busy · Steady seating' },
  { hour: '3 PM', busy: 34, note: 'Relaxed · Easy walk-in' },
  { hour: '5 PM', busy: 26, note: 'Quiet · Evening chai' },
  { hour: '6 PM', busy: 44, note: 'A little busy' },
  { hour: '7 PM', busy: 78, note: 'Busy · Dinner service' },
  { hour: '8 PM', busy: 94, note: 'Peak · Handi biryani hour', live: true },
  { hour: '9 PM', busy: 62, note: 'Moderate · Warm tables' },
  { hour: '10 PM', busy: 28, note: 'Last orders before 10:30 PM' },
];

export const WEEKLY_HOURS = [
  { day: 'Monday', hours: '11:30 AM – 10:30 PM' },
  { day: 'Tuesday', hours: '11:30 AM – 10:30 PM' },
  { day: 'Wednesday', hours: '11:30 AM – 10:30 PM' },
  { day: 'Thursday', hours: '11:30 AM – 10:30 PM' },
  { day: 'Friday', hours: '11:30 AM – 10:30 PM' },
  { day: 'Saturday', hours: '11:30 AM – 10:30 PM' },
  { day: 'Sunday', hours: '11:30 AM – 10:30 PM' },
];
