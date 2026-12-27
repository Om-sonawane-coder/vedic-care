export type HairConcern =
  | 'Hair Fall'
  | 'Dandruff'
  | 'Dryness'
  | 'Frizz'
  | 'Scalp Care';

export type ProductType = 'Oil' | 'Cleanser' | 'Mask' | 'Serum';

export type HairType = 'Straight' | 'Wavy' | 'Curly' | 'Coily';

export interface Product {
  id: number;
  name: string;
  collection: string;
  type: ProductType;
  price: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  concerns: HairConcern[];
  hairTypes: HairType[];
  inStock: boolean;
  volume: string;
  keyIngredients: string[];
  benefits: string[];
  howToUse: string;
  ingredientList: string;
}

export interface IngredientItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  origin: string;
  icon: 'amla' | 'bhringraj' | 'brahmi' | 'hibiscus' | 'coconut';
}

export interface Testimonial {
  quote: string;
  author: string;
  city: string;
  rating: number;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; description: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HAIR_CONCERNS: HairConcern[] = [
  'Hair Fall',
  'Dandruff',
  'Dryness',
  'Frizz',
  'Scalp Care',
];

export const PRODUCT_TYPES: ProductType[] = ['Oil', 'Cleanser', 'Mask', 'Serum'];

export const HAIR_TYPES: HairType[] = ['Straight', 'Wavy', 'Curly', 'Coily'];

export const PRODUCTS: Product[] = [
  {
    id: 0,
    name: 'Ayurvedic Hair Growth Oil',
    collection: 'THE ROOTS COLLECTION',
    type: 'Oil',
    price: 749,
    rating: 4.9,
    reviewCount: 128,
    badge: 'BESTSELLER',
    shortDescription: 'A grounding pre-wash ritual with amla and bhringraj.',
    fullDescription:
      'A slow-infused botanical oil crafted to nourish the scalp and support stronger-looking roots. Warm a few drops between your palms and massage gently before wash day for a restorative Ayurvedic ritual.',
    image: '/images/product-0.webp',
    concerns: ['Hair Fall', 'Scalp Care', 'Dryness'],
    hairTypes: ['Straight', 'Wavy', 'Curly', 'Coily'],
    inStock: true,
    volume: '100 ml / 3.4 fl oz',
    keyIngredients: [
      'Amla (Indian Gooseberry) — traditionally used for conditioning pre-wash rituals',
      'Bhringraj (False Daisy) — cherished herb for Indian scalp oiling traditions',
      'Cold-pressed Coconut & Sesame Oils — lightweight, deeply comforting base',
    ],
    benefits: [
      'Supports a nourished, balanced scalp environment',
      'Conditions lengths prior to cleansing to help reduce breakage',
      'Leaves hair feeling softer, smoother, and naturally lustrous',
      'Silicone-free, mineral-oil-free, and cruelty-free formula',
    ],
    howToUse:
      'Warm a small amount between your palms and gently massage into the scalp using circular motions. Work the remaining oil through your lengths. Leave on for 45–60 minutes (or overnight) before washing with the Herbal Hair Cleanser. Use 1–2 times weekly.',
    ingredientList:
      'Sesamum Indicum (Sesame) Seed Oil, Cocos Nucifera (Coconut) Oil, Eclipta Prostrata (Bhringraj) Extract, Phyllanthus Emblica (Amla) Fruit Extract, Bacopa Monnieri (Brahmi) Leaf Extract, Hibiscus Rosa-Sinensis Flower Extract, Rosmarinus Officinalis (Rosemary) Leaf Oil, Tocopherol (Vitamin E).',
  },
  {
    id: 1,
    name: 'Herbal Hair Cleanser',
    collection: 'THE ROOTS COLLECTION',
    type: 'Cleanser',
    price: 599,
    rating: 4.8,
    reviewCount: 96,
    shortDescription: 'A gentle daily cleanse with brahmi and reetha.',
    fullDescription:
      'A thoughtful, sulphate-free herbal cleanser designed to lift everyday buildup and excess oil without stripping natural softness. Infused with brahmi, reetha, and shikakai for a fresh, calm scalp.',
    image: '/images/product-1.webp',
    concerns: ['Dandruff', 'Scalp Care', 'Hair Fall'],
    hairTypes: ['Straight', 'Wavy', 'Curly'],
    inStock: true,
    volume: '200 ml / 6.8 fl oz',
    keyIngredients: [
      'Brahmi (Water Hyssop) — pairs with gentle cleansing and scalp comfort',
      'Reetha (Soapnut) — naturally derived mild lathering botanical',
      'Shikakai — traditional fruit pod cleanser known for softness',
    ],
    benefits: [
      'Gently removes dirt, oil, and pre-wash oil residue',
      'Helps keep the scalp feeling clean, refreshed, and comfortable',
      'Maintains softness through mid-lengths and ends',
      'Gentle enough for frequent everyday use',
    ],
    howToUse:
      'Wet hair thoroughly. Apply a coin-sized amount to your scalp and massage gently with your fingertips to build a soft lather. Rinse thoroughly with lukewarm water and repeat if washing out oil.',
    ingredientList:
      'Aqua, Coco-Glucoside, Sapindus Mukorossi (Reetha) Fruit Extract, Acacia Concinna (Shikakai) Fruit Extract, Bacopa Monnieri (Brahmi) Extract, Aloe Barbadensis Leaf Juice, Glycerin, Azadirachta Indica (Neem) Leaf Extract, Citric Acid, Phenoxyethanol, Natural Fragrance.',
  },
  {
    id: 2,
    name: 'Nourishing Hair Mask',
    collection: 'THE ROOTS COLLECTION',
    type: 'Mask',
    price: 899,
    rating: 4.9,
    reviewCount: 74,
    badge: 'DEEPLY NOURISHING',
    shortDescription: 'A rich hibiscus treatment for dry, thirsty lengths.',
    fullDescription:
      'A velvety weekly conditioning mask steeped with hibiscus petals, shea butter, and cold-pressed coconut oil. Designed to soften parched strands, ease detangling, and restore natural bounce.',
    image: '/images/product-2.webp',
    concerns: ['Dryness', 'Frizz', 'Hair Fall'],
    hairTypes: ['Wavy', 'Curly', 'Coily'],
    inStock: true,
    volume: '200 g / 7.0 oz',
    keyIngredients: [
      'Hibiscus (The Rose Mallow) — prized for soft, easy-to-manage hair',
      'Coconut Oil (Cocos Nucifera) — replenishes and softens dry lengths',
      'Amla Extract — complements deep conditioning rituals',
    ],
    benefits: [
      'Intensely softens dry, brittle, or heat-styled lengths',
      'Helps smooth the hair cuticle for easier detangling',
      'Adds weightless moisture and healthy-looking sheen',
      'Ideal as a weekly self-care ritual after cleansing',
    ],
    howToUse:
      'After cleansing, gently squeeze excess water from hair. Smooth a generous amount from mid-lengths to ends. Leave on for 10–15 minutes, then rinse thoroughly with cool to lukewarm water.',
    ingredientList:
      'Aqua, Cetearyl Alcohol, Cocos Nucifera (Coconut) Oil, Butyrospermum Parkii (Shea) Butter, Hibiscus Rosa-Sinensis Flower Extract, Phyllanthus Emblica (Amla) Extract, Glycerin, Behentrimonium Chloride, Panthenol, Tocopherol, Benzyl Alcohol, Ethylhexylglycerin.',
  },
  {
    id: 3,
    name: 'Anti-Frizz Hair Serum',
    collection: 'THE ROOTS COLLECTION',
    type: 'Serum',
    price: 699,
    rating: 4.7,
    reviewCount: 62,
    shortDescription: 'A featherlight finish for smooth, polished strands.',
    fullDescription:
      'A silky, non-greasy botanical finishing serum that tames flyaways and shields strands from everyday humidity. A couple of drops leave hair looking sleek, calm, and touchably soft.',
    image: '/images/product-3.webp',
    concerns: ['Frizz', 'Dryness'],
    hairTypes: ['Straight', 'Wavy', 'Curly', 'Coily'],
    inStock: true,
    volume: '50 ml / 1.7 fl oz',
    keyIngredients: [
      'Cold-pressed Coconut Ester — lightweight slip without heaviness',
      'Amla Seed Oil — smooths rough cuticles and adds subtle shine',
      'Hibiscus Infusion — helps soften flyaways on humid mornings',
    ],
    benefits: [
      'Smooths frizz and static instantly with a featherlight feel',
      'Helps protect lengths against everyday humidity',
      'Leaves a natural satin sheen with zero sticky residue',
      'Works effortlessly on damp or dry hair',
    ],
    howToUse:
      'Dispense 1–3 drops into your palms, rub together lightly, and glide over damp or dry mid-lengths and ends. Focus on areas prone to frizz or flyaways. Do not rinse.',
    ingredientList:
      'Coco-Caprylate/Caprate, Isoamyl Laurate, Cocos Nucifera (Coconut) Oil, Phyllanthus Emblica (Amla) Seed Oil, Hibiscus Rosa-Sinensis Flower Oil, Argania Spinosa Kernel Oil, Tocopherol (Vitamin E), Natural Botanical Fragrance.',
  },
];

export const INGREDIENTS: IngredientItem[] = [
  {
    id: 'amla',
    name: 'Amla',
    subtitle: 'Indian Gooseberry',
    description:
      'A tart green fruit traditionally infused into hair oils for a conditioning pre-wash ritual.',
    origin: 'Harvested across central India',
    icon: 'amla',
  },
  {
    id: 'bhringraj',
    name: 'Bhringraj',
    subtitle: 'False Daisy',
    description:
      'A cherished Ayurvedic herb with a long history in Indian scalp oiling rituals.',
    origin: 'Grown in mineral-rich alluvial soil',
    icon: 'bhringraj',
  },
  {
    id: 'brahmi',
    name: 'Brahmi',
    subtitle: 'Water Hyssop',
    description:
      'A delicate botanical that pairs with gentle cleansing and scalp care.',
    origin: 'Cultivated in cool, shaded wetlands',
    icon: 'brahmi',
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus',
    subtitle: 'The Rose Mallow',
    description:
      'Vibrant petals treasured in traditional rituals for soft, easy-to-manage hair.',
    origin: 'Hand-picked in southern gardens',
    icon: 'hibiscus',
  },
  {
    id: 'coconut',
    name: 'Coconut Oil',
    subtitle: 'Cocos Nucifera',
    description:
      'A familiar staple in Indian homes, used to replenish and soften dry lengths.',
    origin: 'Cold-pressed from coastal coconuts',
    icon: 'coconut',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '“A lovely Sunday ritual. The oil feels rich without being difficult to rinse, and my hair feels softer afterward.”',
    author: 'Ananya M.',
    city: 'Bengaluru',
    rating: 5,
  },
  {
    quote:
      '“The cleanser leaves my scalp feeling fresh without making my ends feel stripped. It fits right into my routine.”',
    author: 'Rhea S.',
    city: 'Mumbai',
    rating: 5,
  },
  {
    quote:
      '“I reach for the serum on humid mornings. A couple of drops are enough to smooth the flyaways.”',
    author: 'Ishaan P.',
    city: 'Pune',
    rating: 5,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'hairType',
    question: 'What’s your natural hair type?',
    options: [
      { label: 'Straight', description: 'Falls smoothly from root to tip' },
      { label: 'Wavy', description: 'Loose S-shaped movement and texture' },
      { label: 'Curly', description: 'Defined spirals or springy ringlets' },
      { label: 'Coily', description: 'Tightly coiled, voluminous texture' },
    ],
  },
  {
    id: 'concern',
    question: 'What is your primary hair concern right now?',
    options: [
      { label: 'Hair Fall', description: 'Supporting stronger-looking roots' },
      { label: 'Dandruff', description: 'Keeping the scalp calm and clear' },
      { label: 'Dryness', description: 'Replenishing thirsty, brittle lengths' },
      { label: 'Frizz', description: 'Smoothing flyaways and humidity' },
    ],
  },
  {
    id: 'scalp',
    question: 'How does your scalp usually feel two days after washing?',
    options: [
      { label: 'Balanced', description: 'Comfortable, neither dry nor oily' },
      { label: 'Oily', description: 'Needs a gentle, refreshing cleanse' },
      { label: 'Dry or Tight', description: 'Craves soothing nourishment' },
      { label: 'Flaky', description: 'Occasional buildup or sensitivity' },
    ],
  },
  {
    id: 'ritual',
    question: 'How much time do you enjoy spending on wash day?',
    options: [
      { label: 'Quick & Simple', description: 'A clean, effortless daily step' },
      { label: 'Balanced Ritual', description: 'A quick oil massage and wash' },
      { label: 'Full Slow Ritual', description: 'Pre-wash oil, cleanse, and mask' },
      { label: 'On-the-Go Polish', description: 'Lightweight leave-in smoothing' },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How should I start my routine?',
    answer:
      'Begin with two simple staples: a gentle Herbal Hair Cleanser paired with either the Ayurvedic Hair Growth Oil (as a weekly pre-wash massage) or the Anti-Frizz Hair Serum (for daily smoothing). Consistency matters more than complexity.',
  },
  {
    question: 'Can I use the oil on a sensitive scalp?',
    answer:
      'Our oil is formulated with traditional botanicals and no mineral oil or synthetic dyes. We always recommend doing a small patch test behind your ear or on your inner wrist 24 hours before first use.',
  },
  {
    question: 'Do you ship across India?',
    answer:
      'Yes, this storefront preview models standard pan-India shipping. In a live store, orders typically dispatch within 1–2 business days and arrive in 3–6 business days depending on your pin code.',
  },
];
