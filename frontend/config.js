/* Frontend Configuration */
const API_CONFIG = {
  // Backend API Base URL
  BASE_URL: 'http://localhost:5000',
  
  // API Endpoints
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/api/auth/login',
      REGISTER: '/api/auth/register',
      ME: '/api/auth/me'
    },
    PRODUCTS: {
      LIST: '/api/products',
      DETAIL: '/api/products/:id',
      CREATE: '/api/products',
      UPDATE: '/api/products/:id',
      DELETE: '/api/products/:id'
    },
    CART: {
      GET: '/api/cart',
      ADD: '/api/cart',
      UPDATE: '/api/cart/:itemId',
      REMOVE: '/api/cart/:itemId',
      CLEAR: '/api/cart'
    },
    ORDERS: {
      LIST: '/api/orders',
      DETAIL: '/api/orders/:id',
      CREATE: '/api/orders',
      UPDATE: '/api/orders/:id'
    }
  },

  // Timeout settings (in milliseconds)
  TIMEOUT: 10000,

  // CORS settings
  CORS: {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    }
  }
};

// Helper function to make API calls
async function apiCall(method, endpoint, data = null) {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const options = {
    method,
    headers: {
      ...API_CONFIG.CORS.headers
    }
  };

  // Add credentials if available
  const token = localStorage.getItem('token');
  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`;
  }

  // Add body for POST, PUT requests
  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Call Error [${method} ${endpoint}]:`, error);
    throw error;
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { API_CONFIG, apiCall };
}
