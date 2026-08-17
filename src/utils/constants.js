// API Base URL
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// App Configuration
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Rinen Corporation';
export const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:5173';

// Currency
export const DEFAULT_CURRENCY = import.meta.env.VITE_DEFAULT_CURRENCY || 'INR';
export const SUPPORTED_CURRENCIES = ['INR', 'USD', 'EUR', 'GBP'];

// Language
export const DEFAULT_LANGUAGE = import.meta.env.VITE_DEFAULT_LANGUAGE || 'en';
export const SUPPORTED_LANGUAGES = ['en', 'hi'];

// Pagination
export const ITEMS_PER_PAGE = 12;
export const PRODUCTS_PER_PAGE = 12;
export const ORDERS_PER_PAGE = 10;

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  PACKED: 'packed',
  SHIPPED: 'shipped',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  FAILED: 'failed',
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

// Booking Status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
};

// User Roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
};

// Product Collections
export const COLLECTIONS = {
  PREMIUM: 'Premium Collection',
  CLASSIC: 'Classic Collection',
  ESSENTIAL: 'Essential Collection',
  LUXURY: 'Luxury Collection',
};

// Product Categories (from brief)
export const CATEGORIES = {
  BEDSHEETS: 'Bedsheets',
  BATH_LINENS: 'Bath Linens',
  DUVETS: 'Duvets & Quilts',
  PILLOWS: 'Pillows & Cushions',
};

// Exclusive Colors (from brief)
export const EXCLUSIVE_COLORS = [
  { name: 'Snow White', value: '#FFFFFF' },
  { name: 'Midnight Navy', value: '#1a1a40' },
  { name: 'Charcoal Night', value: '#36454F' },
  { name: 'Red One', value: '#DC143C' },
  { name: 'Emerald Green', value: '#50C878' },
  { name: 'Chocolate Mocha', value: '#3D2B1F' },
  { name: 'Silver Moon', value: '#C0C0C0' },
  { name: 'Valhalla Light', value: '#F5F5DC' },
];

// Sizes
export const BEDSHEET_SIZES = [
  { label: 'Single (90 x 54")', value: '90x54' },
  { label: 'Single (90 x 60")', value: '90x60' },
  { label: 'Single (108 x 72")', value: '108x72' },
  { label: 'Double (90 x 95")', value: '90x95' },
  { label: 'King (108 x 108")', value: '108x108' },
];

export const DUVET_SIZES = [
  { label: 'Single (90 x 60")', value: '90x60' },
  { label: 'Double (90 x 95")', value: '90x95' },
  { label: 'King (90 x 108")', value: '90x108' },
  { label: 'King (100 x 108")', value: '100x108' },
];

export const PILLOW_SIZES = [
  { label: '27 x 17"', value: '27x17' },
  { label: '30 x 20"', value: '30x20' },
  { label: '34 x 24"', value: '34x24' },
];

// Contact Information (from brief)
export const CONTACT_INFO = {
  email: 'hello@rinencorp.com',
  phone: '+91 9811-820-186',
  alternatePhone: '+91 9891-265-421',
  address: 'R-278, Greater Kailash - I, New Delhi, India - 110048',
  workshop: 'Plot No. - 37, Badarpur, New Delhi, India - 110048',
  gstin: '07AAICB2631D1Z4',
  website: 'rinencorp.com',
};

// Social Media
export const SOCIAL_MEDIA = {
  facebook: '#',
  instagram: '#',
  twitter: '#',
  linkedin: '#',
  youtube: '#',
};

// Regex Patterns
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[6-9]\d{9}$/,
  PINCODE: /^\d{6}$/,
  GSTIN: /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/,
};

// Toast Messages
export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: 'Logged in successfully',
    LOGOUT: 'Logged out successfully',
    REGISTER: 'Registration successful',
    UPDATE: 'Updated successfully',
    DELETE: 'Deleted successfully',
    ADD_TO_CART: 'Added to cart',
    ORDER_PLACED: 'Order placed successfully',
    BOOKING_CREATED: 'Booking created successfully',
  },
  ERROR: {
    GENERIC: 'Something went wrong',
    LOGIN: 'Login failed',
    NETWORK: 'Network error. Please try again',
    UNAUTHORIZED: 'Unauthorized access',
    NOT_FOUND: 'Resource not found',
  },
};

// Animation Durations
export const ANIMATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
};

// Breakpoints (matches Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
};
