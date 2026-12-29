export type PresetId = 'cafe' | 'bakery' | 'retail';

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sku: string;
}

export interface StorePreset {
  id: PresetId;
  label: string;
  storeName: string;
  location: string;
  taxRate: number;
  items: CatalogItem[];
}

export const STORE_PRESETS: Record<PresetId, StorePreset> = {
  cafe: {
    id: 'cafe',
    label: 'Cafe',
    storeName: 'Rowan Espresso Bar',
    location: 'Counter 1',
    taxRate: 0.08,
    items: [
      { id: 'c1', name: 'Flat White', category: 'Espresso', price: 4.5, stock: 84, sku: 'ESP-01' },
      { id: 'c2', name: 'Iced Oat Latte', category: 'Cold Bar', price: 5.75, stock: 62, sku: 'CLD-04' },
      { id: 'c3', name: 'Batch Brew', category: 'Filter', price: 3.5, stock: 48, sku: 'FLT-02' },
      { id: 'c4', name: 'Matcha Tonic', category: 'Seasonal', price: 6.25, stock: 29, sku: 'SEA-08' },
      { id: 'c5', name: 'Cardamom Bun', category: 'Pastry', price: 4.25, stock: 16, sku: 'PST-11' },
      { id: 'c6', name: 'House Beans 250g', category: 'Retail', price: 15.0, stock: 12, sku: 'RET-03' },
    ],
  },
  bakery: {
    id: 'bakery',
    label: 'Bakery',
    storeName: 'Larkin & Sons Bakery',
    location: 'Window Till',
    taxRate: 0.05,
    items: [
      { id: 'b1', name: 'Country Sourdough', category: 'Loaves', price: 8.5, stock: 22, sku: 'BRD-01' },
      { id: 'b2', name: 'Seeded Rye Loaf', category: 'Loaves', price: 9.0, stock: 14, sku: 'BRD-03' },
      { id: 'b3', name: 'Butter Croissant', category: 'Pastry', price: 4.0, stock: 34, sku: 'VIE-02' },
      { id: 'b4', name: 'Almond Galette', category: 'Pastry', price: 5.5, stock: 18, sku: 'VIE-07' },
      { id: 'b5', name: 'Olive Focaccia', category: 'Flatbread', price: 6.75, stock: 11, sku: 'FLT-05' },
      { id: 'b6', name: 'Box of Six Buns', category: 'Takeaway', price: 21.0, stock: 9, sku: 'BOX-06' },
    ],
  },
  retail: {
    id: 'retail',
    label: 'Market & Goods',
    storeName: 'Northline Goods',
    location: 'Canopy Stall 4',
    taxRate: 0.07,
    items: [
      { id: 'r1', name: 'Canvas Tote', category: 'Bags', price: 28.0, stock: 27, sku: 'BAG-02' },
      { id: 'r2', name: 'Leather Cardholder', category: 'Small Goods', price: 42.0, stock: 15, sku: 'LTH-01' },
      { id: 'r3', name: 'Stoneware Mug', category: 'Homeware', price: 24.0, stock: 19, sku: 'CER-05' },
      { id: 'r4', name: 'Beeswax Taper Pair', category: 'Homeware', price: 14.0, stock: 36, sku: 'HOM-09' },
      { id: 'r5', name: 'Linen Tea Towel', category: 'Textiles', price: 18.0, stock: 21, sku: 'TXT-04' },
      { id: 'r6', name: 'Brass Key Loop', category: 'Accessories', price: 19.5, stock: 24, sku: 'ACC-07' },
    ],
  },
};

export const HERO_METRICS = [
  { value: '1.8 sec', label: 'Average tap-to-pay approval', detail: 'Measured on standard iOS & Android phones' },
  { value: '100%', label: 'Offline queue capture rate', detail: 'Local encrypted ledger syncs on reconnect' },
  { value: '4,200+', label: 'Active independent counters', detail: 'Cafes, bakeries, pop-ups, and retail shops' },
  { value: '$0 / mo', label: 'Hardware lease required', detail: 'Run on the phones your team already carries' },
];

export interface PricingTier {
  id: 'starter' | 'pro';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  transactionFee: string;
  ctaLabel: string;
  highlighted?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For solo counters, market stalls, and weekend pop-ups.',
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    transactionFee: '1.6% + $0.10 per tapped card',
    ctaLabel: 'Start with Starter',
    features: [
      'Tap to Pay on iPhone and Android NFC phones',
      'Unlimited catalog items and quick-price keypad',
      'Offline sales queue with automatic sync',
      'Email and SMS digital receipts',
      'Daily payout summary export',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For busy multi-staff shops, bakeries, and growing cafes.',
    monthlyPrice: 29,
    annualMonthlyPrice: 23,
    transactionFee: '1.4% + $0.08 per tapped card',
    ctaLabel: 'Request Pro Trial',
    highlighted: true,
    features: [
      'Everything in Starter across unlimited phones',
      'Live multi-device inventory deduction & low-stock alerts',
      'Staff PIN sign-in, tip pooling, and shift closeout reports',
      'Bluetooth kitchen and receipt printer routing',
      'Priority merchant phone and chat support',
    ],
  },
];

export const GENERATED_IMAGES = {
  heroCafe: '/src/assets/images/hero_swifttill_cafe_1798542968327.jpg',
  featureTap: '/src/assets/images/feature_tap_to_pay_1798542969011.jpg',
  featureRetail: '/src/assets/images/feature_retail_inventory_1798542969848.jpg',
  storyBakery: '/src/assets/images/story_harbor_bakehouse_1798542970288.jpg',
  storyMarket: '/src/assets/images/story_northline_market_1798542970581.jpg',
};
