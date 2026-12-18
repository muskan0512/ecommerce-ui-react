export const categories = ['All', 'Produce', 'Dairy', 'Bakery', 'Pantry', 'Snacks']

export const products = [
  {
    id: 'mangoes',
    name: 'Alphonso Mangoes',
    detail: 'Sweet, sun-ripened · 1 box',
    category: 'Produce',
    price: 249,
    oldPrice: 299,
    rating: '4.9',
    badge: 'Seasonal pick',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'spinach',
    name: 'Farm Fresh Spinach',
    detail: 'Locally grown · 1 bunch',
    category: 'Produce',
    price: 49,
    oldPrice: null,
    rating: '4.8',
    badge: 'Fresh today',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'milk',
    name: 'Farmhouse Whole Milk',
    detail: 'Creamy & wholesome · 1 L',
    category: 'Dairy',
    price: 72,
    oldPrice: null,
    rating: '4.9',
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'bread',
    name: 'Country Sourdough',
    detail: 'Slow-fermented · 400 g',
    category: 'Bakery',
    price: 159,
    oldPrice: 185,
    rating: '4.7',
    badge: 'Baked this morning',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'oil',
    name: 'Cold-Pressed Mustard Oil',
    detail: 'Wood-pressed · 1 L',
    category: 'Pantry',
    price: 285,
    oldPrice: null,
    rating: '4.8',
    badge: 'Pantry staple',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'brownie',
    name: 'Dark Chocolate Brownie',
    detail: 'Rich cocoa & baked fresh · 2 pcs',
    category: 'Snacks',
    price: 135,
    oldPrice: 159,
    rating: '4.9',
    badge: 'Good for you',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85',
  },
]

export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}
