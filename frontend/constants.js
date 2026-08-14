/* Frontend Configuration & Setup Guide */

const FRONTEND_CONFIG = {
  // ========================
  // API CONFIGURATION
  // ========================
  API: {
    BASE_URL: 'http://localhost:5000',
    VERSION: 'v1',
    TIMEOUT: 10000  // 10 seconds
  },

  // ========================
  // PAGES & ROUTES
  // ========================
  PAGES: {
    HOME: 'index.html',
    BOOKS: 'books.html',
    BOOK_DETAILS: 'book-details.html',
    CART: 'cart.html',
    CHECKOUT: 'checkout.html',
    LOGIN: 'login.html',
    ADMIN: 'admin.html'
  },

  // ========================
  // STORAGE KEYS
  // ========================
  STORAGE: {
    TOKEN: 'token',
    USER_EMAIL: 'userEmail',
    CART: 'cart',
    THEME: 'theme',
    BOOKS_DB: 'booksDatabase'
  },

  // ========================
  // FEATURES
  // ========================
  FEATURES: {
    DARK_MODE: true,
    NEWSLETTER: true,
    ADMIN_LOGIN: true,
    PAYMENT_OPTIONS: ['cod', 'upi', 'card'],
    TAX_RATE: 0.18,  // 18% GST
    FREE_SHIPPING_LIMIT: 500
  },

  // ========================
  // VALIDATION
  // ========================
  VALIDATION: {
    MIN_PASSWORD_LENGTH: 6,
    MIN_PHONE_LENGTH: 10,
    MIN_PINCODE_LENGTH: 6
  },

  // ========================
  // CATEGORIES
  // ========================
  CATEGORIES: [
    { id: 'fiction', name: 'Fiction', icon: 'fa-book-open' },
    { id: 'non-fiction', name: 'Non-Fiction', icon: 'fa-book' },
    { id: 'academic', name: 'Academic', icon: 'fa-graduation-cap' },
    { id: 'children', name: 'Children', icon: 'fa-child' },
    { id: 'competitive', name: 'Competitive Exams', icon: 'fa-trophy' }
  ],

  // ========================
  // ADMIN CREDENTIALS (Default)
  // ========================
  ADMIN: {
    EMAIL: 'admin@bookstore.com',
    PASSWORD: 'admin123'
    // NOTE: Change these in production!
  }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FRONTEND_CONFIG;
}
