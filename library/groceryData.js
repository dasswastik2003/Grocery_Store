export const INITIAL_ITEMS = [
  { id: 1, name: "Apple", price: 25, category: "fruits" },
  { id: 2, name: "Banana", price: 12, category: "fruits" },
  { id: 3, name: "Mango", price: 38, category: "fruits" },
  { id: 4, name: "Grapes", price: 45, category: "fruits" },
  { id: 5, name: "Orange", price: 20, category: "fruits" },
  { id: 6, name: "Carrot", price: 10, category: "vegetables" },
  { id: 7, name: "Tomato", price: 22, category: "vegetables" },
  { id: 8, name: "Potato", price: 15, category: "vegetables" },
  { id: 9, name: "Spinach", price: 18, category: "vegetables" },
  { id: 10, name: "Onion", price: 9, category: "vegetables" },
  { id: 11, name: "Milk", price: 14, category: "dairy" },
  { id: 12, name: "Yogurt", price: 20, category: "dairy" },
  { id: 13, name: "Cheese", price: 55, category: "dairy" },
  { id: 14, name: "Butter", price: 32, category: "dairy" },
  { id: 15, name: "Bread", price: 28, category: "bakery" },
  { id: 16, name: "Croissant", price: 19, category: "bakery" },
  { id: 17, name: "Muffin", price: 24, category: "bakery" },
  { id: 18, name: "Eggs", price: 40, category: "meat" },
  { id: 19, name: "Chicken", price: 85, category: "meat" },
  { id: 20, name: "Beef", price: 120, category: "meat" },
];

export const CATEGORIES = [
  "fruits",
  "vegetables",
  "dairy",
  "bakery",
  "meat",
  "other",
];

export const CATEGORY_STYLES = {
  fruits: { bg: "bg-amber-100", text: "text-amber-800", dot: "bg-amber-400" },
  vegetables: {
    bg: "bg-green-100",
    text: "text-green-800",
    dot: "bg-green-500",
  },
  dairy: { bg: "bg-blue-100", text: "text-blue-800", dot: "bg-blue-400" },
  bakery: { bg: "bg-pink-100", text: "text-pink-800", dot: "bg-pink-400" },
  meat: { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-400" },
  other: { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-400" },
};

// Coupon codes → percentage discount
export const COUPONS = {
  SAVE10: 10,
  FRESH20: 20,
  MARKET5: 5,
  WELCOME15: 15,
};

// Auto discount thresholds
export const AUTO_DISCOUNTS = [
  { min: 100, pct: 10 },
  { min: 50, pct: 5 },
];

export const SORT_OPTIONS = [
  { value: "default", label: "Default order" },
  { value: "price-asc", label: "Price: low → high" },
  { value: "price-desc", label: "Price: high → low" },
  { value: "name-asc", label: "Name A → Z" },
];
