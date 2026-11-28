export const HERO_BG_URL =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80';
export const STUDY_BANNER_URL =
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1920&q=80';

export const IMAGES = {
  tapsilog:
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
  longsilog:
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
  tocilog:
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  chicksilog:
    'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
  hotsilog:
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
  spanishLatte:
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  icedAmericano:
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
  caramelLatte:
    'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
  mochaLatte:
    'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
  coldBrew:
    'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
  hotAmericano:
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
  icedMatcha:
    'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
  mangoSago:
    'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
  fries:
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
  cheeseBread:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
};

export const INITIAL_MENU_ITEMS = [
  {
    id: 'm-1',
    name: 'Tapsilog',
    category: 'SILOG',
    price: 79,
    description: 'Beef tapa + garlic rice + egg',
    featured: true,
    available: true,
    image: IMAGES.tapsilog,
  },
  {
    id: 'm-2',
    name: 'Longsilog',
    category: 'SILOG',
    price: 75,
    description: 'Filipino longganisa + garlic rice + egg',
    featured: true,
    available: true,
    image: IMAGES.longsilog,
  },
  {
    id: 'm-3',
    name: 'Tocilog',
    category: 'SILOG',
    price: 75,
    description: 'Sweet cured pork + garlic rice + egg',
    featured: false,
    available: true,
    image: IMAGES.tocilog,
  },
  {
    id: 'm-4',
    name: 'Chicksilog',
    category: 'SILOG',
    price: 85,
    description: 'Crispy chicken + garlic rice + egg',
    featured: false,
    available: true,
    image: IMAGES.chicksilog,
  },
  {
    id: 'm-5',
    name: 'Hotsilog',
    category: 'SILOG',
    price: 55,
    description: 'Hotdog + garlic rice + egg',
    featured: false,
    available: true,
    image: IMAGES.hotsilog,
  },
  {
    id: 'm-6',
    name: 'Iced Spanish Latte',
    category: 'COFFEE',
    price: 89,
    description: 'Espresso with sweet cream & milk',
    featured: true,
    available: true,
    image: IMAGES.spanishLatte,
  },
  {
    id: 'm-7',
    name: 'Iced Americano',
    category: 'COFFEE',
    price: 75,
    description: 'Double espresso over ice',
    featured: false,
    available: true,
    image: IMAGES.icedAmericano,
  },
  {
    id: 'm-8',
    name: 'Caramel Latte',
    category: 'COFFEE',
    price: 95,
    description: 'Espresso, milk & caramel drizzle',
    featured: false,
    available: true,
    image: IMAGES.caramelLatte,
  },
  {
    id: 'm-9',
    name: 'Mocha Latte',
    category: 'COFFEE',
    price: 95,
    description: 'Espresso, milk & chocolate syrup',
    featured: false,
    available: true,
    image: IMAGES.mochaLatte,
  },
  {
    id: 'm-10',
    name: 'Cold Brew',
    category: 'COFFEE',
    price: 85,
    description: '18-hour cold steeped coffee',
    featured: false,
    available: true,
    image: IMAGES.coldBrew,
  },
  {
    id: 'm-11',
    name: 'Hot Americano',
    category: 'COFFEE',
    price: 65,
    description: 'Classic double espresso',
    featured: false,
    available: true,
    image: IMAGES.hotAmericano,
  },
  {
    id: 'm-12',
    name: 'Iced Matcha',
    category: 'NON-COFFEE',
    price: 89,
    description: 'Japanese matcha with oat milk',
    featured: false,
    available: true,
    image: IMAGES.icedMatcha,
  },
  {
    id: 'm-13',
    name: 'Mango Sago',
    category: 'NON-COFFEE',
    price: 75,
    description: 'Fresh mango with tapioca pearls',
    featured: false,
    available: true,
    image: IMAGES.mangoSago,
  },
  {
    id: 'm-14',
    name: 'Fries',
    category: 'SNACKS',
    price: 59,
    description: 'Crispy golden fries with dip',
    featured: false,
    available: true,
    image: IMAGES.fries,
  },
  {
    id: 'm-15',
    name: 'Cheese Bread',
    category: 'SNACKS',
    price: 45,
    description: 'Warm pan de sal with cheese',
    featured: false,
    available: true,
    image: IMAGES.cheeseBread,
  },
];

export const INITIAL_TABLES = [
  { id: 'A1', zone: 'A', zoneLabel: 'INDIVIDUAL DESKS (A)', capacity: 1, status: 'available' },
  { id: 'A2', zone: 'A', zoneLabel: 'INDIVIDUAL DESKS (A)', capacity: 1, status: 'available' },
  { id: 'A3', zone: 'A', zoneLabel: 'INDIVIDUAL DESKS (A)', capacity: 1, status: 'reserved' },
  { id: 'A4', zone: 'A', zoneLabel: 'INDIVIDUAL DESKS (A)', capacity: 1, status: 'available' },
  { id: 'B1', zone: 'B', zoneLabel: 'SHARED (B)', capacity: 2, status: 'available' },
  { id: 'B2', zone: 'B', zoneLabel: 'SHARED (B)', capacity: 2, status: 'occupied' },
  { id: 'C1', zone: 'C', zoneLabel: 'SHARED TABLE (C)', capacity: 4, status: 'available' },
  { id: 'C2', zone: 'C', zoneLabel: 'SHARED TABLE (C)', capacity: 4, status: 'reserved' },
  { id: 'D1', zone: 'D', zoneLabel: 'DESKS (D)', capacity: 1, status: 'available' },
  { id: 'D2', zone: 'D', zoneLabel: 'DESKS (D)', capacity: 1, status: 'occupied' },
  { id: 'D3', zone: 'D', zoneLabel: 'DESKS (D)', capacity: 1, status: 'available' },
];

export const INITIAL_ORDERS = [
  {
    id: '#1024',
    customer: 'Maria Santos',
    itemsSummary: 'Tapsilog, Iced Spanish Latte',
    total: 168,
    status: 'Preparing',
    table: 'Table A1',
    time: '3 mins ago',
  },
  {
    id: '#1023',
    customer: 'Juan dela Cruz',
    itemsSummary: 'Longsilog × 2, Cold Brew',
    total: 235,
    status: 'Ready',
    table: 'Counter Pickup',
    time: '9 mins ago',
  },
  {
    id: '#1022',
    customer: 'Ana Reyes',
    itemsSummary: 'Chicksilog, Caramel Latte',
    total: 180,
    status: 'Completed',
    table: 'Table B1',
    time: '21 mins ago',
  },
  {
    id: '#1021',
    customer: 'Pedro Gomez',
    itemsSummary: 'Tocilog, Hot Americano',
    total: 140,
    status: 'Completed',
    table: 'Table C1',
    time: '34 mins ago',
  },
];

export const INITIAL_RESERVATIONS = [
  {
    id: 'RES-801',
    tableId: 'A3',
    guestName: 'Camille Mendoza',
    date: '2026-11-28',
    time: '09:00',
    guests: 1,
    status: 'Confirmed',
  },
  {
    id: 'RES-802',
    tableId: 'C2',
    guestName: 'UPV Study Group',
    date: '2026-11-28',
    time: '13:00',
    guests: 4,
    status: 'Confirmed',
  },
];

export const WEEKLY_SALES_DATA = [
  { day: 'Mon', amount: 4200, label: '₱4.2k' },
  { day: 'Tue', amount: 5100, label: '₱5.1k' },
  { day: 'Wed', amount: 3800, label: '₱3.8k' },
  { day: 'Thu', amount: 6200, label: '₱6.2k' },
  { day: 'Fri', amount: 7400, label: '₱7.4k' },
  { day: 'Sat', amount: 8450, label: '₱8.4k', highlight: true },
  { day: 'Sun', amount: 6900, label: '₱6.9k' },
];

/**
 * ============================================================================
 * 3. CENTRALIZED STATE STORE (src/context/StoreContext.jsx)
 * ============================================================================
 */
