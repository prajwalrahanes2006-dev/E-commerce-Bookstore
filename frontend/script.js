/* ===========================
   BOOKSTORE JAVASCRIPT
   Modular JavaScript for complete e-commerce functionality
   =========================== */

// ===========================
// DATA MANAGEMENT
// ===========================

// base URL for backend API; adjust as needed for deployment
const API_BASE = 'http://localhost:5000';

// helper that reloads booksDatabase from backend
async function refreshBooksFromServer() {
    try {
        const res = await apiFetch('/api/products');
        if (res.ok) {
            const json = await res.json();
            booksDatabase = json.data.map(p => ({
                id: p._id,
                title: p.title,
                author: p.author,
                category: p.category,
                price: p.price,
                rating: p.rating,
                stock: p.stock,
                description: p.description,
                image: p.image,
                bestseller: p.bestseller,
                reviews: p.reviews || []
            }));
            persistBooks();
        }
    } catch (e) {
        console.warn('Could not refresh books from server', e);
    }
}

// wrapper around fetch that prefixes the API base URL
function apiFetch(path, options) {
    return fetch(API_BASE + path, options);
}

// Sample books database (loaded from localStorage when available)
let booksDatabase = (function() {
    try {
        const stored = localStorage.getItem('booksDatabase');
        if (stored) return JSON.parse(stored);
    } catch (e) {
        console.warn('Could not read booksDatabase from localStorage', e);
    }

    return [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "fiction",
        price: 299,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1543002588-d83a5ad7d0ee?w=300&h=400&fit=crop",
        publisher: "Scribner",
        description: "A classic novel about the American Dream and the Jazz Age.",
        bestseller: true,
        reviews: [
            { author: "John", rating: 5, text: "A masterpiece!" },
            { author: "Sarah", rating: 4, text: "Great story, beautifully written." }
        ]
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "fiction",
        price: 349,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=400&fit=crop",
        publisher: "Lippincott",
        description: "A gripping tale of racial injustice and childhood innocence.",
        bestseller: true,
        reviews: []
    },
    {
        id: 3,
        title: "Thinking Fast and Slow",
        author: "Daniel Kahneman",
        category: "non-fiction",
        price: 449,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=300&h=400&fit=crop",
        publisher: "Farrar, Straus and Giroux",
        description: "Explores the psychology of decision-making and cognitive biases.",
        bestseller: false,
        reviews: []
    },
    {
        id: 4,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "non-fiction",
        price: 599,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1495446815901-a7297e45a3d5?w=300&h=400&fit=crop",
        publisher: "Harvill Secker",
        description: "A brief history of humankind from the Stone Age to modern times.",
        bestseller: true,
        reviews: []
    },
    {
        id: 5,
        title: "Physics for Dummies",
        author: "Steven Holzner",
        category: "academic",
        price: 399,
        rating: 3.9,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=400&fit=crop",
        publisher: "For Dummies",
        description: "A comprehensive guide to understanding physics concepts.",
        bestseller: false,
        reviews: []
    },
    {
        id: 6,
        title: "Chemistry Fundamentals",
        author: "Dr. Maria Gonzalez",
        category: "academic",
        price: 449,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1532936057696-2fe9fd4c1af6?w=300&h=400&fit=crop",
        publisher: "Academic Press",
        description: "Essential chemistry concepts for students.",
        bestseller: false,
        reviews: []
    },
    {
        id: 7,
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        category: "children",
        price: 299,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1491841573634-28db1a7ea6ca?w=300&h=400&fit=crop",
        publisher: "Bloomsbury",
        description: "The magical beginning of Harry Potter's journey.",
        bestseller: true,
        reviews: []
    },
    {
        id: 8,
        title: "The Winnie-the-Pooh Collection",
        author: "A.A. Milne",
        category: "children",
        price: 249,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=400&fit=crop",
        publisher: "E.P. Dutton",
        description: "Charming stories of Winnie the Pooh and his friends.",
        bestseller: false,
        reviews: []
    },
    {
        id: 9,
        title: "JEE Main Physics",
        author: "H.C. Verma",
        category: "competitive",
        price: 599,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=400&fit=crop",
        publisher: "Bharati Bhawan",
        description: "Complete guide for JEE Main physics preparation.",
        bestseller: true,
        reviews: []
    },
    {
        id: 10,
        title: "NEET Biology Guide",
        author: "Dr. Pradeep",
        category: "competitive",
        price: 549,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=400&fit=crop",
        publisher: "Pradeep Publications",
        description: "Comprehensive guide for NEET biology preparation.",
        bestseller: false,
        reviews: []
    },
    {
        id: 11,
        title: "1984",
        author: "George Orwell",
        category: "fiction",
        price: 329,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1543002588-d83a5ad7d0ee?w=300&h=400&fit=crop",
        publisher: "Secker & Warburg",
        description: "A dystopian novel about totalitarianism.",
        bestseller: true,
        reviews: []
    },
    {
        id: 12,
        title: "The Art of War",
        author: "Sun Tzu",
        category: "non-fiction",
        price: 199,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1515432957206-208f52475b60?w=300&h=400&fit=crop",
        publisher: "Penguin Classics",
        description: "Ancient Chinese military treatise on strategy.",
        bestseller: false,
        reviews: []
    }
];
})();

function persistBooks() {
    try {
        localStorage.setItem('booksDatabase', JSON.stringify(booksDatabase));
    } catch (e) {
        console.warn('Could not persist booksDatabase to localStorage', e);
    }
}

// ===========================
// CART MANAGEMENT
// ===========================

/**
 * Initializes cart from localStorage
 * @returns {Array} Cart items array
 */
function initCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

/**
 * Saves cart to localStorage
 * @param {Array} cart - Cart items array
 */
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

/**
 * Updates cart item count in navbar
 */
async function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount');

    if (isAuthenticated()) {
        try {
            const token = getAuthToken();
            const res = await apiFetch('/api/cart', {
                headers: { 'Authorization': 'Bearer ' + token }
            });
            if (res.ok) {
                const serverCart = await res.json();
                const totalItems = serverCart.data.items.reduce((sum, item) => sum + item.quantity, 0);
                cartCountElements.forEach(el => { el.textContent = totalItems; });
                return;
            }
        } catch (e) {
            console.warn('Could not load cart count from server', e);
        }
    }

    // fallback to localStorage cart
    const cart = initCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => { el.textContent = totalItems; });
}

/**
 * Adds book to cart
 * @param {Object} book - Book object to add
 * @param {number} quantity - Quantity to add (default: 1)
 */
async function addToCart(book, quantity = 1) {
    // check if user is authenticated
    if (!isAuthenticated()) {
        alert('Please login first to add items to cart.');
        window.location.href = 'login.html';
        return;
    }

    // try updating server cart; if it fails fall back to local storage
    const token = getAuthToken();
    try {
        const res = await apiFetch('/api/cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({ productId: book.id, quantity })
        });
        if (res.ok) {
            const serverCart = await res.json();
            // update localStorage with server data
            const localCart = serverCart.data.items.map(item => ({
                id: item.product._id,
                itemId: item._id,
                title: item.product.title,
                price: item.product.price,
                image: item.product.image,
                author: item.product.author,
                quantity: item.quantity
            }));
            saveCart(localCart);
            showNotification(`"${book.title}" added to cart!`);
            return;
        } else {
            console.warn('Server cart update failed');
        }
    } catch (e) {
        console.warn('Could not contact server to update cart', e);
    }

    // fallback to local storage
    const cart = initCart();
    const existingItem = cart.find(item => item.id === book.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            price: book.price,
            image: book.image,
            author: book.author,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    showNotification(`"${book.title}" added to cart!`);
}

/**
 * Removes item from cart
 * @param {number} bookId - ID of book to remove
 */
async function removeFromCart(bookId) {
    const cart = initCart();
    const item = cart.find(item => item.id === bookId);
    if (!item) return;

    // call API to remove
    try {
        const token = getAuthToken();
        const res = await apiFetch(`/api/cart/${item.itemId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        if (res.ok) {
            const serverCart = await res.json();
            const localCart = serverCart.data.items.map(item => ({
                id: item.product._id,
                itemId: item._id,
                title: item.product.title,
                price: item.product.price,
                image: item.product.image,
                author: item.product.author,
                quantity: item.quantity
            }));
            saveCart(localCart);
        } else {
            console.warn('Failed to remove from cart on server');
        }
    } catch (e) {
        console.warn('Error removing from cart', e);
        const newCart = cart.filter(item => item.id !== bookId);
        saveCart(newCart);
    }
}

/**
 * Updates item quantity in cart
 * @param {number} bookId - ID of book
 * @param {number} quantity - New quantity
 */
async function updateCartQuantity(bookId, quantity) {
    const cart = initCart();
    const item = cart.find(item => item.id === bookId);
    
    if (item) {
        if (quantity <= 0) {
            await removeFromCart(bookId);
            return;
        }
        // call API to update
        try {
            const token = getAuthToken();
            const res = await apiFetch(`/api/cart/${item.itemId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify({ quantity })
            });
            if (res.ok) {
                const serverCart = await res.json();
                const localCart = serverCart.data.items.map(item => ({
                    id: item.product._id,
                    itemId: item._id,
                    title: item.product.title,
                    price: item.product.price,
                    image: item.product.image,
                    author: item.product.author,
                    quantity: item.quantity
                }));
                saveCart(localCart);
            } else {
                console.warn('Failed to update cart on server');
            }
        } catch (e) {
            console.warn('Error updating cart', e);
            item.quantity = quantity;
            saveCart(cart);
        }
    }
}

/**
 * Calculates cart totals
 * @returns {Object} Subtotal, tax, shipping, total
 */
function calculateCartTotal() {
    const cart = initCart();
    const subtotal = cart.reduce((sum, item) => {
        const price = item.price || 0;
        const qty = item.quantity || 1;
        return sum + (price * qty);
    }, 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const tax = subtotal * 0.18; // 18% tax
    const total = subtotal + tax + shipping;
    
    return { subtotal, tax, shipping, total };
}

// ===========================
// THEME MANAGEMENT
// ===========================

/**
 * Initialize dark/light mode theme
 */
function initTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

/**
 * Toggle between dark and light mode
 */
function toggleTheme() {
    const body = document.body;
    const currentTheme = localStorage.getItem('theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.classList.toggle('dark-mode');
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
}

// ===========================
// NAVIGATION & DISPLAY UTILITIES
// ===========================

/**
 * Shows notification message
 * @param {string} message - Message to display
 * @param {number} duration - Duration in milliseconds (default: 2000)
 */
function showNotification(message, duration = 2000) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

/**
 * Generates star rating HTML
 * @param {number} rating - Rating value (0-5)
 * @returns {string} HTML string of stars
 */
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

/**
 * Formats currency for INR
 * @param {number} value - Value to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2
    }).format(value);
}

// ===========================
// BOOK CARD RENDERING
// ===========================

/**
 * Creates HTML for book card
 * @param {Object} book - Book object
 * @param {boolean} showDetails - Whether to show details link (default: true)
 * @returns {string} HTML string
 */
function createBookCard(book, showDetails = true) {
    const badge = book.bestseller ? '<div class="book-badge">Bestseller</div>' : '';
    
    return `
        <div class="book-card">
            <div class="book-image-container">
                <img src="${book.image}" alt="${book.title}" class="book-image">
                ${badge}
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-rating">${generateStars(book.rating)} ${book.rating}</div>
                <div class="book-price">₹${book.price.toFixed(2)}</div>
                <div class="book-actions">
                    ${showDetails ? `<button class="btn btn-secondary" onclick="window.location.href='book-details.html?id=${book.id}'">View</button>` : ''}
                    <button class="btn btn-primary" onclick="addToCart(${JSON.stringify(book).replace(/"/g, '&quot;')})">Add</button>
                </div>
            </div>
        </div>
    `;
}

// ===========================
// HOME PAGE FUNCTIONS
// ===========================

/**
 * Initialize home page
 */
async function initHomePage() {
    initTheme();
    updateCartCount();
    setupEventListeners();
    await refreshBooksFromServer();
    loadFeaturedBooks();
}

/**
 * Load featured books on home page
 */
function loadFeaturedBooks() {
    const featuredBooksContainer = document.getElementById('featuredBooks');
    if (!featuredBooksContainer) return;
    
    const featuredBooks = booksDatabase.slice(0, 6);
    featuredBooksContainer.innerHTML = featuredBooks.map(book => createBookCard(book)).join('');
}

/**
 * Handle newsletter subscription
 */
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const messageEl = document.getElementById('newsletterMessage');
    
    messageEl.textContent = '✓ Thank you for subscribing!';
    messageEl.style.color = 'var(--success-color)';
    event.target.reset();
    
    setTimeout(() => {
        messageEl.textContent = '';
    }, 3000);
}

// ===========================
// BOOKS PAGE FUNCTIONS
// ===========================

/**
 * Initialize books listing page
 */
async function initBooksPage() {
    initTheme();
    updateCartCount();
    setupEventListeners();
    await refreshBooksFromServer();
    
    // Get category from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category && category !== 'all') {
        const el = document.querySelector(`input[value="${category}"]`);
        if (el) el.checked = true;
        updatePageTitle(category);
    }
    
    displayBooks();
    setupFilters();
}

/**
 * Update page title based on category
 */
function updatePageTitle(category) {
    const pageTitle = document.getElementById('pageTitle');
    const categoryNames = {
        'fiction': 'Fiction Books',
        'non-fiction': 'Non-Fiction Books',
        'academic': 'Academic Books',
        'children': 'Children Books',
        'competitive': 'Competitive Exam Books'
    };
    
    if (pageTitle && categoryNames[category]) {
        pageTitle.textContent = categoryNames[category];
    }
}

/**
 * Setup filter event listeners
 */
function setupFilters() {
    // Category filters
    document.querySelectorAll('input[name="category"]').forEach(input => {
        input.addEventListener('change', displayBooks);
    });
    
    // Price filter
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            document.getElementById('priceValue').textContent = e.target.value;
            displayBooks();
        });
    }
    
    // Sort
    const sortBy = document.getElementById('sortBy');
    if (sortBy) {
        sortBy.addEventListener('change', displayBooks);
    }
}

/**
 * Display books based on filters
 */
function displayBooks() {
    const selectedCategory = document.querySelector('input[name="category"]:checked')?.value || 'all';
    const maxPrice = parseInt(document.getElementById('priceRange')?.value) || 1000;
    const sortBy = document.getElementById('sortBy')?.value || 'newest';
    const searchTerm = document.getElementById('searchBooks')?.value.toLowerCase() || '';
    
    // Filter books
    let filteredBooks = booksDatabase.filter(book => {
        const categoryMatch = selectedCategory === 'all' || book.category === selectedCategory;
        const priceMatch = book.price <= maxPrice;
        const searchMatch = book.title.toLowerCase().includes(searchTerm) || 
                          book.author.toLowerCase().includes(searchTerm);
        
        return categoryMatch && priceMatch && searchMatch;
    });
    
    // Sort books
    if (sortBy === 'price-low') {
        filteredBooks.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filteredBooks.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        filteredBooks.sort((a, b) => b.rating - a.rating);
    }
    
    // Display books
    const booksGrid = document.getElementById('booksGrid');
    if (booksGrid) {
        booksGrid.innerHTML = filteredBooks.length > 0 
            ? filteredBooks.map(book => createBookCard(book)).join('')
            : '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No books found. Try adjusting your filters.</p>';
    }
}

/**
 * Clear all filters
 */
function clearFilters() {
    document.querySelector('input[value="all"]').checked = true;
    document.getElementById('priceRange').value = 1000;
    document.getElementById('priceValue').textContent = 1000;
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('sortBy').value = 'newest';
    if (document.getElementById('searchBooks')) {
        document.getElementById('searchBooks').value = '';
    }
    displayBooks();
}

/**
 * Sort books
 */
function sortBooks() {
    displayBooks();
}

/**
 * Search books admin sidebar
 */
function searchBooksAdmin() {
    const searchTerm = document.getElementById('bookSearchAdmin')?.value.toLowerCase() || '';
    
    const filteredBooks = booksDatabase.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || 
        book.author.toLowerCase().includes(searchTerm)
    );
    
    displayAdminBooks(filteredBooks);
}

/**
 * Filter books in admin
 */
function filterBooksAdmin() {
    const category = document.getElementById('categoryFilterAdmin')?.value || '';
    
    const filteredBooks = category 
        ? booksDatabase.filter(book => book.category === category)
        : booksDatabase;
    
    displayAdminBooks(filteredBooks);
}

// ===========================
// BOOK DETAILS PAGE FUNCTIONS
// ===========================

/**
 * Initialize book details page
 */
async function initBookDetailsPage() {
    initTheme();
    updateCartCount();
    setupEventListeners();
    await refreshBooksFromServer();
    
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');
    if (bookId) {
        displayBookDetails(bookId);
        loadRelatedBooks(bookId);
    }
}

/**
 * Display book details
 */
function displayBookDetails(bookId) {
    const book = booksDatabase.find(b => b.id === bookId);
    if (!book) return;
    
    const container = document.getElementById('bookDetailsContainer');
    
    const reviewsHTML = book.reviews.length > 0
        ? book.reviews.map(review => `
            <div class="review-item">
                <div class="review-header">
                    <span class="review-author">${review.author}</span>
                    <span class="review-date">★ ${review.rating}</span>
                </div>
                <p class="review-text">${review.text}</p>
            </div>
        `).join('')
        : '<p>No reviews yet. Be the first to review!</p>';
    
    const badge = book.bestseller ? '<span class="book-badge">Bestseller</span>' : '';
    
    container.innerHTML = `
        <div class="book-details-image-container">
            <img src="${book.image}" alt="${book.title}" class="book-details-image">
            ${badge}
        </div>
        <div class="book-details-info">
            <h1>${book.title}</h1>
            <p class="book-author">by ${book.author}</p>
            <div class="details-rating">
                ${generateStars(book.rating)}
                <span>${book.rating} (${book.reviews.length} reviews)</span>
            </div>
            <p><strong>Publisher:</strong> ${book.publisher}</p>
            <div class="details-price">₹${book.price.toFixed(2)}</div>
            <p class="details-description">${book.description}</p>
            <div class="book-details-actions">
                <button class="btn btn-primary" style="flex: 1; padding: 1rem;" onclick="addToCart(${JSON.stringify(book).replace(/"/g, '&quot;')})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
            <div class="reviews-section">
                <h2>Customer Reviews</h2>
                ${reviewsHTML}
            </div>
        </div>
    `;
}

/**
 * Load related books
 */
function loadRelatedBooks(bookId) {
    const book = booksDatabase.find(b => b.id === bookId);
    if (!book) return;
    
    const relatedBooks = booksDatabase
        .filter(b => b.category === book.category && b.id !== bookId)
        .slice(0, 4);
    
    const relatedBooksContainer = document.getElementById('relatedBooks');
    if (relatedBooksContainer) {
        relatedBooksContainer.innerHTML = relatedBooks.map(b => createBookCard(b)).join('');
    }
}

// ===========================
// CART PAGE FUNCTIONS
// ===========================

/**
 * Initialize cart page
 */
async function initCartPage() {
    initTheme();
    updateCartCount();
    setupEventListeners();

    // restrict access: only allow if logged in
    if (!isAuthenticated()) {
        alert('Please login first to view your cart.');
        window.location.href = 'login.html';
        return;
    }

    // load cart from server and sync with local storage
    try {
        const token = getAuthToken();
        const res = await apiFetch('/api/cart', {
            headers: { 'Authorization': 'Bearer ' + token }
        });
        if (res.ok) {
            const serverCart = await res.json();
            console.log('Server cart response:', serverCart);
            
            if (serverCart.data && serverCart.data.items && Array.isArray(serverCart.data.items)) {
                // map server cart items to local format
                const localCart = serverCart.data.items.map(item => ({
                    id: item.product._id,
                    itemId: item._id,
                    title: item.product.title,
                    price: item.product.price,
                    image: item.product.image,
                    author: item.product.author,
                    quantity: item.quantity
                }));
                console.log('Mapped local cart:', localCart);
                localStorage.setItem('cart', JSON.stringify(localCart));
            } else {
                console.warn('Cart response structure:', serverCart);
                localStorage.setItem('cart', JSON.stringify([]));
            }
        } else {
            const errText = await res.text();
            console.warn('Server cart fetch failed:', res.status, errText);
            localStorage.setItem('cart', JSON.stringify([]));
        }
    } catch (e) {
        console.warn('Unable to fetch cart from server', e);
        localStorage.setItem('cart', JSON.stringify([]));
    }

    displayCartItems();
}

/**
 * Proceed to checkout - check authentication
 */
function proceedToCheckout() {
    if (!isAuthenticated()) {
        alert('Please login to proceed to checkout');
        window.location.href = 'login.html';
        return;
    }
    
    // Check if cart has items
    const cart = initCart();
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    window.location.href = 'checkout.html';
}

/**
 * Display cart items
 */
function displayCartItems() {
    const cart = initCart();
    const cartItemsBody = document.getElementById('cartItemsBody');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');
    
    console.log('Displaying cart items:', cart);
    
    if (!cartItemsBody) {
        console.error('cartItemsBody element not found');
        return;
    }
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }
    
    emptyCart.style.display = 'none';
    cartContent.style.display = 'grid';
    
    // Display items
    try {
        const html = cart.map(item => {
            const itemTotal = (item.price || 0) * (item.quantity || 1);
            return `
        <tr>
            <td>
                <div class="cart-item-info">
                    <img src="${item.image || ''}" alt="${item.title || 'Product'}" class="cart-item-image" style="width: 50px; height: 70px; object-fit: cover;">
                    <div>
                        <strong>${item.title || 'Unknown'}</strong>
                        <p>${item.author || 'N/A'}</p>
                    </div>
                </div>
            </td>
            <td>₹${(item.price || 0).toFixed(2)}</td>
            <td>
                <div class="quantity-control">
                    <button onclick="updateQuantity('${item.id}', ${(item.quantity || 1) - 1})">-</button>
                    <input type="text" value="${item.quantity || 1}" readonly>
                    <button onclick="updateQuantity('${item.id}', ${(item.quantity || 1) + 1})">+</button>
                </div>
            </td>
            <td>₹${itemTotal.toFixed(2)}</td>
            <td>
                <button class="btn btn-secondary" onclick="removeItem('${item.id}')">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </td>
        </tr>
        `;
        }).join('');
        cartItemsBody.innerHTML = html;
        console.log('Cart HTML rendered');
    } catch (e) {
        console.error('Error rendering cart:', e);
    }
    
    // Update totals
    const { subtotal, tax, shipping, total } = calculateCartTotal();
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('shipping').textContent = shipping.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

/**
 * Helper to update quantity and refresh display
 */
async function updateQuantity(bookId, quantity) {
    await updateCartQuantity(bookId, quantity);
    displayCartItems();
}

/**
 * Helper to remove item and refresh display
 */
async function removeItem(bookId) {
    await removeFromCart(bookId);
    displayCartItems();
}

// ===========================
// CHECKOUT PAGE FUNCTIONS
// ===========================

/**
 * Initialize checkout page
 */
function initCheckoutPage() {
    initTheme();
    updateCartCount();
    setupEventListeners();
    
    // Check if user is authenticated
    if (!isAuthenticated()) {
        alert('Please login to proceed to checkout');
        window.location.href = 'login.html';
        return;
    }
    
    // Setup payment method toggle
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', togglePaymentForm);
    });
    
    displayOrderSummary();
}

/**
 * Initialize orders page
 */
function initOrdersPage() {
    initTheme();
    updateCartCount();
    setupEventListeners();
    
    // Check if user is logged in
    if (!isAuthenticated()) {
        document.getElementById('loginRequired').style.display = 'block';
        document.getElementById('ordersList').style.display = 'none';
    } else {
        document.getElementById('loginRequired').style.display = 'none';
        document.getElementById('ordersList').style.display = 'block';
        loadUserOrders();
    }
}

/**
 * Toggle payment form based on selection
 */
function togglePaymentForm() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const cardForm = document.getElementById('cardForm');
    const upiForm = document.getElementById('upiForm');
    
    cardForm.style.display = selectedPayment === 'card' ? 'block' : 'none';
    upiForm.style.display = selectedPayment === 'upi' ? 'block' : 'none';
}

/**
 * Display order summary on checkout
 */
function displayOrderSummary() {
    const cart = initCart();
    const summaryItems = document.getElementById('summaryItems');
    
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.title} x ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const { subtotal, tax, shipping, total } = calculateCartTotal();
    document.getElementById('summarySubtotal').textContent = subtotal.toFixed(2);
    document.getElementById('summaryShipping').textContent = shipping.toFixed(2);
    document.getElementById('summaryTax').textContent = tax.toFixed(2);
    document.getElementById('summaryTotal').textContent = total.toFixed(2);
}

/**
 * Place order
 */
function placeOrder() {
    // Check if user is authenticated
    if (!isAuthenticated()) {
        alert('Please login to place an order');
        window.location.href = 'login.html';
        return;
    }

    // Validate form
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const pincode = document.getElementById('pincode').value.trim();

    if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
        alert('Please fill in all address fields');
        return;
    }

    // Construct shipping address
    const shippingAddress = `${fullName}, ${address}, ${city}, ${state} - ${pincode}, Phone: ${phone}, Email: ${email}`;

    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (paymentMethod === 'razorpay') {
        // Handle Razorpay payment
        initiateRazorpayPayment(shippingAddress, fullName, email);
        return;
    }

    // For COD, proceed directly
    createOrder(shippingAddress, paymentMethod);
}

/**
 * Create order via API
 */
async function createOrder(shippingAddress, paymentMethod) {
    try {
        console.log('Creating order with:', { shippingAddress, paymentMethod });
        const token = getAuthToken();
        console.log('Auth token:', token ? 'present' : 'missing');
        
        const res = await apiFetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({
                shippingAddress,
                paymentMethod
            })
        });

        console.log('API response status:', res.status);
        const json = await res.json();
        console.log('API response:', json);
        
        if (res.ok && json.success) {
            // Clear cart after successful order
            localStorage.removeItem('cart');

            // Show success modal
            document.getElementById('orderMessage').textContent = `Order placed successfully! Order ID: ${json.data._id || 'N/A'}`;
            document.getElementById('successModal').style.display = 'flex';

            // Update payment status if COD
            if (paymentMethod === 'cod') {
                json.data.paymentStatus = 'pending';
            }

            showNotification('Order placed successfully!');
        } else {
            alert('Failed to place order: ' + (json.message || 'Unknown error'));
        }
    } catch (err) {
        console.error('Order creation error:', err);
        alert('Failed to place order. Please try again.');
    }
}

/**
 * Initiate Razorpay payment
 */
async function initiateRazorpayPayment(shippingAddress, customerName, customerEmail) {
    try {
        // Get cart total
        const { total } = calculateCartTotal();
        
        // Get Razorpay key from backend
        const keyRes = await apiFetch('/api/orders/razorpay-key');
        const keyData = await keyRes.json();
        if (!keyRes.ok || !keyData.success) {
            alert('Failed to get payment configuration');
            return;
        }
        
        // Create Razorpay order
        const token = getAuthToken();
        const res = await apiFetch('/api/orders/create-razorpay-order', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({
                amount: total * 100, // Razorpay expects amount in paisa
                shippingAddress
            })
        });

        const json = await res.json();
        if (!res.ok || !json.success) {
            alert('Failed to initiate payment: ' + (json.message || 'Unknown error'));
            return;
        }

        // Initialize Razorpay checkout
        const options = {
            key: keyData.key, // Use key from backend
            amount: json.data.amount,
            currency: json.data.currency,
            name: 'BookStore',
            description: 'Book Purchase',
            order_id: json.data.id,
            handler: function (response) {
                // Payment successful, verify and create order
                verifyRazorpayPayment(response, shippingAddress, customerName);
            },
            prefill: {
                name: customerName,
                email: customerEmail
            },
            theme: {
                color: '#3498db'
            }
        };

        const rzp = new Razorpay(options);
        rzp.open();
    } catch (err) {
        console.error('Razorpay payment error:', err);
        alert('Failed to initiate payment. Please try again.');
    }
}

/**
 * Verify Razorpay payment and create order
 */
async function verifyRazorpayPayment(razorpayResponse, shippingAddress, customerName) {
    try {
        const token = getAuthToken();
        const res = await apiFetch('/api/orders/verify-razorpay-payment', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({
                razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                razorpay_order_id: razorpayResponse.razorpay_order_id,
                razorpay_signature: razorpayResponse.razorpay_signature,
                shippingAddress
            })
        });

        const json = await res.json();
        if (res.ok && json.success) {
            // Clear cart
            localStorage.removeItem('cart');
            updateCartCount();
            
            // Show success message
            showOrderSuccess(customerName, `Order #${json.data._id.slice(-8)} placed successfully! Payment received.`);
        } else {
            alert('Payment verification failed: ' + (json.message || 'Unknown error'));
        }
    } catch (err) {
        console.error('Payment verification error:', err);
        alert('Payment verification failed. Please contact support.');
    }
}

/**
 * Show order success modal
 */
function showOrderSuccess(customerName, message) {
    // Clear cart
    localStorage.removeItem('cart');
    updateCartCount();
    
    // Show success modal
    const modal = document.getElementById('successModal');
    const messageEl = document.getElementById('orderMessage');
    messageEl.textContent = message;
    modal.style.display = 'flex';
    
    // Auto-redirect after 3 seconds
    setTimeout(() => {
        window.location.href = 'orders.html';
    }, 3000);
}

// ===========================
// AUTHENTICATION FUNCTIONS
// ===========================

/**
 * Helpers for token-based auth
 */
function getAuthToken() {
    return localStorage.getItem('token');
}

function isAuthenticated() {
    return !!getAuthToken();
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('cart');
    // Show logout modal instead of notification
    showLogoutModal();
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1200);
}

function showLogoutModal() {
    // Remove any existing modal
    const existing = document.getElementById('logoutModal');
    if (existing) existing.remove();

    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'logoutModal';
    modal.innerHTML = `
        <div class="modal-content success-modal">
            <i class="fas fa-sign-out-alt"></i>
            <h2>Logged out successfully!</h2>
            <p>You have been logged out. Redirecting to login...</p>
        </div>
    `;
    document.body.appendChild(modal);
    // Remove modal after 1.2s
    setTimeout(() => {
        modal.remove();
    }, 1200);
}

/**
 * Toggle between login and signup forms
 */
function toggleAuthForms() {
    const loginBox = document.getElementById('loginBox');
    const signupBox = document.getElementById('signupBox');
    
    loginBox.style.display = loginBox.style.display === 'none' ? 'block' : 'none';
    signupBox.style.display = signupBox.style.display === 'none' ? 'block' : 'none';
}

/**
 * Validate login form
 */
function validateLoginForm() {
    let isValid = true;
    
    // Clear all error messages and classes
    document.getElementById('loginEmailError').textContent = '';
    document.getElementById('loginPasswordError').textContent = '';
    document.getElementById('loginEmail').classList.remove('error');
    document.getElementById('loginPassword').classList.remove('error');
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Email validation
    if (!email) {
        document.getElementById('loginEmailError').textContent = '✗ Email is required';
        document.getElementById('loginEmail').classList.add('error');
        isValid = false;
    } else if (!isValidEmail(email)) {
        document.getElementById('loginEmailError').textContent = '✗ Please enter a valid email';
        document.getElementById('loginEmail').classList.add('error');
        isValid = false;
    }
    
    // Password validation
    if (!password) {
        document.getElementById('loginPasswordError').textContent = '✗ Password is required';
        document.getElementById('loginPassword').classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('loginPasswordError').textContent = '✗ Password must be at least 6 characters';
        document.getElementById('loginPassword').classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Handle login form submission
 */
async function handleLogin(event) {
    event.preventDefault();
    
    // Validate form
    if (!validateLoginForm()) {
        return;
    }
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
        // hit the correct auth route on the backend
        const res = await apiFetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        // make sure we only try to parse JSON when we actually received it
        let data = {};
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            data = await res.json();
        }
        if (!res.ok) {
            // backend sets message on failures
            throw new Error(data.message || 'Login failed');
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('userEmail', email);
        showNotification('Login successful!');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } catch (err) {
        alert(err.message);
    }
}

/**
 * Validate email format using regex
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number (10 digits)
 */
function isValidPhone(phone) {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

/**
 * Validate signup form
 */
function validateSignupForm() {
    let isValid = true;
    
    // Clear all error messages and classes
    document.getElementById('signupNameError').textContent = '';
    document.getElementById('signupEmailError').textContent = '';
    document.getElementById('signupPhoneError').textContent = '';
    document.getElementById('signupPasswordError').textContent = '';
    document.getElementById('confirmPasswordError').textContent = '';
    document.getElementById('termsError').textContent = '';
    
    document.getElementById('signupName').classList.remove('error');
    document.getElementById('signupEmail').classList.remove('error');
    document.getElementById('signupPhone').classList.remove('error');
    document.getElementById('signupPassword').classList.remove('error');
    document.getElementById('confirmPassword').classList.remove('error');
    document.getElementById('termsCheckbox').classList.remove('error');
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const termsCheckbox = document.getElementById('termsCheckbox').checked;
    
    // Name validation
    if (!name) {
        document.getElementById('signupNameError').textContent = '✗ Full name is required';
        document.getElementById('signupName').classList.add('error');
        isValid = false;
    } else if (name.length < 2) {
        document.getElementById('signupNameError').textContent = '✗ Name must be at least 2 characters';
        document.getElementById('signupName').classList.add('error');
        isValid = false;
    }
    
    // Email validation
    if (!email) {
        document.getElementById('signupEmailError').textContent = '✗ Email is required';
        document.getElementById('signupEmail').classList.add('error');
        isValid = false;
    } else if (!isValidEmail(email)) {
        document.getElementById('signupEmailError').textContent = '✗ Please enter a valid email';
        document.getElementById('signupEmail').classList.add('error');
        isValid = false;
    }
    
    // Phone validation
    if (!phone) {
        document.getElementById('signupPhoneError').textContent = '✗ Phone number is required';
        document.getElementById('signupPhone').classList.add('error');
        isValid = false;
    } else if (!isValidPhone(phone)) {
        document.getElementById('signupPhoneError').textContent = '✗ Phone must be 10 digits';
        document.getElementById('signupPhone').classList.add('error');
        isValid = false;
    }
    
    // Password validation
    if (!password) {
        document.getElementById('signupPasswordError').textContent = '✗ Password is required';
        document.getElementById('signupPassword').classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('signupPasswordError').textContent = '✗ Password must be at least 6 characters';
        document.getElementById('signupPassword').classList.add('error');
        isValid = false;
    }
    
    // Confirm password validation
    if (!confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = '✗ Please confirm your password';
        document.getElementById('confirmPassword').classList.add('error');
        isValid = false;
    } else if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = '✗ Passwords do not match';
        document.getElementById('confirmPassword').classList.add('error');
        isValid = false;
    }
    
    // Terms validation
    if (!termsCheckbox) {
        document.getElementById('termsError').textContent = '✗ You must agree to the terms and conditions';
        document.getElementById('termsCheckbox').classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Handle signup form submission
 */
async function handleSignup(event) {
    event.preventDefault();
    
    // Validate form
    if (!validateSignupForm()) {
        return;
    }

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    try {
        // signup also goes through the auth path (register + OTP flow)
        const res = await apiFetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, confirmPassword, name, phone })
        });

        let data = {};
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            data = await res.json();
        }
        if (!res.ok) {
            throw new Error(data.message || 'Signup failed');
        }

        // automatically log in the user
        localStorage.setItem('token', data.token);
        localStorage.setItem('userEmail', email);
        showNotification('Account created successfully!');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } catch (err) {
        alert(err.message);
    }
}

// ===========================
// ADMIN PANEL FUNCTIONS
// ===========================

/**
 * Initialize admin page
 */
function initAdminPage() {
    initTheme();
    setupEventListeners();
    
    // Check if admin is logged in
    const isAdminLogged = sessionStorage.getItem('adminLoggedIn');
    const adminLoginModal = document.getElementById('adminLoginModal');
    const adminNav = document.getElementById('adminNav');
    const adminDashboard = document.getElementById('adminDashboard');
    
    if (isAdminLogged) {
        adminLoginModal.style.display = 'none';
        adminNav.style.display = 'block';
        adminDashboard.style.display = 'block';
        loadAdminBooks();
        
        // Load orders if orders tab is active
        const activeTab = document.querySelector('.admin-tab.active');
        if (activeTab && activeTab.id === 'ordersTab') {
            loadAdminOrders();
        }
    } else {
        adminLoginModal.style.display = 'flex';
    }
}

/**
 * Handle admin login
 */
async function handleAdminLogin(event) {
    event.preventDefault();
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    
    try {
        const res = await apiFetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const json = await res.json();
        if (res.ok && json.success && json.user && json.user.role === 'admin') {
            localStorage.setItem('token', json.token);
            sessionStorage.setItem('adminLoggedIn', 'true');
            document.getElementById('adminLoginModal').style.display = 'none';
            document.getElementById('adminNav').style.display = 'block';
            document.getElementById('adminDashboard').style.display = 'block';
            await loadAdminOrders();
            showNotification('Admin login successful!');
            return;
        }
        throw new Error('Invalid response or not admin user');
    } catch (err) {
        console.error('Admin login error', err);
        // Fallback to static credentials
        if (email === 'admin@bookstore.com' && password === 'admin123') {
            localStorage.setItem('token', 'admin-token-dummy');
            sessionStorage.setItem('adminLoggedIn', 'true');
            document.getElementById('adminLoginModal').style.display = 'none';
            document.getElementById('adminNav').style.display = 'block';
            document.getElementById('adminDashboard').style.display = 'block';
            await loadAdminOrders();
            showNotification('Admin login successful!');
        } else {
            showNotification('Invalid credentials. Use admin@bookstore.com / admin123', 3000);
        }
    }
}

/**
 * Handle admin logout
 */
function handleAdminLogout() {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin.html';
}

/**
 * Switch admin tabs
 */
function switchTab(tabName, el) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected tab
    const tabEl = document.getElementById(tabName + 'Tab');
    if (tabEl) {
        tabEl.classList.add('active');
        
        // Load data for specific tabs
        if (tabName === 'books') {
            loadAdminBooks();
        } else if (tabName === 'orders') {
            loadAdminOrders();
        }
    }

    // Add active class to clicked menu item (use passed element or fallback)
    if (el && el.classList) {
        el.classList.add('active');
    } else {
        const btn = document.querySelector(`.menu-item[onclick*="${tabName}"]`);
        if (btn) btn.classList.add('active');
    }
}

/**
 * Load admin books
 */
// fetch products from server and update local database
async function loadAdminBooks() {
    try {
        const res = await apiFetch('/api/products');
        if (res.ok) {
            const json = await res.json();
            // server returns products with _id
            booksDatabase = json.data.map(p => ({
                id: p._id,
                title: p.title,
                author: p.author,
                category: p.category,
                price: p.price,
                rating: p.rating,
                stock: p.stock,
                description: p.description,
                image: p.image,
                bestseller: p.bestseller,
                reviews: p.reviews || []
            }));
            persistBooks();
            displayAdminBooks(booksDatabase);
            return;
        }
        const txt = await res.text();
        console.error('Failed to load products from API', res.status, txt);
        showNotification('Failed to load products from server (' + res.status + ')', 3000);
    } catch (err) {
        console.error('Error fetching products from API', err);
        showNotification('Error contacting server; using cache', 3000);
    }
    // fallback to local copy if API call fails
    displayAdminBooks(booksDatabase);
}

/**
 * Display books in admin table
 */
function displayAdminBooks(books) {
    const tableBody = document.getElementById('booksTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = books.map(book => `
        <tr>
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td>₹${book.price.toFixed(2)}</td>
            <td>${book.stock != null ? book.stock : 'N/A'}</td>
            <td>${book.rating}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" onclick="editBook('${book.id}')">Edit</button>
                    <button class="delete-btn" onclick="deleteBook('${book.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

/**
 * Open add book modal
 */
function openAddBookModal() {
    document.getElementById('bookId').value = '';
    document.getElementById('bookForm').reset();
    document.getElementById('bookModalTitle').textContent = 'Add New Book';
    document.getElementById('bookModal').style.display = 'flex';
}

/**
 * Close book modal
 */
function closeBookModal() {
    document.getElementById('bookModal').style.display = 'none';
}

/**
 * Edit book
 */
function editBook(bookId) {
    const book = booksDatabase.find(b => b.id === bookId);
    if (!book) return;
    
    document.getElementById('bookId').value = book.id;
    document.getElementById('bookTitle').value = book.title;
    document.getElementById('bookAuthor').value = book.author;
    document.getElementById('bookPublisher').value = book.publisher;
    document.getElementById('bookCategory').value = book.category;
    document.getElementById('bookPrice').value = book.price;
    document.getElementById('bookStock').value = book.stock || '';
    document.getElementById('bookRating').value = book.rating;
    document.getElementById('bookDescription').value = book.description;
    document.getElementById('bookImage').value = book.image;
    document.getElementById('bookBestseller').checked = book.bestseller;
    
    document.getElementById('bookModalTitle').textContent = 'Edit Book';
    document.getElementById('bookModal').style.display = 'flex';
}

/**
 * Save book
 */
async function saveBook(event) {
    event.preventDefault();

    const bookId = document.getElementById('bookId').value;
    // prepare payload for API (do not send id for new)
    const payload = {
        title: document.getElementById('bookTitle').value,
        author: document.getElementById('bookAuthor').value,
        publisher: document.getElementById('bookPublisher').value,
        category: document.getElementById('bookCategory').value,
        price: parseFloat(document.getElementById('bookPrice').value),
        stock: parseInt(document.getElementById('bookStock').value, 10) || 100,
        rating: parseFloat(document.getElementById('bookRating').value) || 0,
        description: document.getElementById('bookDescription').value,
        image: document.getElementById('bookImage').value,
        bestseller: document.getElementById('bookBestseller').checked
    };

    const token = getAuthToken();

    try {
        let res;
        if (bookId) {
            // update existing product
            res = await apiFetch(`/api/products/${bookId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify(payload)
            });
        } else {
            // create new product
            res = await apiFetch('/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify(payload)
            });
        }

        if (res.ok) {
            // refresh the list from server
            await loadAdminBooks();
            showNotification('Book saved successfully!');
            closeBookModal();
        } else {
            const errMsg = await res.text();
            console.error('API error saving book', res.status, errMsg);
            alert('Could not save book: ' + errMsg);
        }
    } catch (err) {
        console.error('Network error during saveBook', err);
        alert('Unable to contact server to save book.');
    }
}

/**
 * Delete book
 */
async function deleteBook(bookId) {
    if (!confirm('Are you sure you want to delete this book?')) return;

    const token = getAuthToken();
    try {
        const res = await apiFetch(`/api/products/${bookId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        if (res.ok) {
            await loadAdminBooks();
            showNotification('Book deleted successfully!');
        } else {
            const errMsg = await res.text();
            console.error('API error deleting book', res.status, errMsg);
            alert('Could not delete book: ' + errMsg);
        }
    } catch (err) {
        console.error('Network error during deleteBook', err);
        alert('Unable to contact server to delete book.');
    }
}

// ===========================
// ADMIN ORDERS FUNCTIONS
// ===========================

/**
 * Load admin orders
 */
async function loadAdminOrders() {
    try {
        const token = getAuthToken();
        const res = await apiFetch('/api/orders/admin/all', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        
        if (res.ok) {
            const json = await res.json();
            displayAdminOrders(json.data || []);
        } else {
            console.error('Failed to load orders', res.status);
            displayAdminOrders([]);
        }
    } catch (err) {
        console.error('Error loading orders:', err);
        displayAdminOrders([]);
    }
}

/**
 * Display orders in admin table
 */
function displayAdminOrders(orders) {
    const tableBody = document.getElementById('ordersTableBody');
    if (!tableBody) return;
    
    if (orders.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="9">No orders found</td></tr>';
        return;
    }
    
    tableBody.innerHTML = orders.map(order => {
        const orderId = (order._id || 'N/A').toString().slice(-8);
        const customerName = order.user ? (order.user.name || order.user.email || 'Unknown') : 'Unknown';
        const itemsCount = order.items ? order.items.length : 0;
        const totalAmount = order.totalAmount || 0;
        const status = order.status || 'pending';
        const paymentMethod = order.paymentMethod || 'N/A';
        const paymentStatus = order.paymentStatus || 'pending';
        const orderDate = order.createdAt || order.orderDate || new Date();
        const formattedDate = new Date(orderDate).toLocaleDateString();
        
        return `
            <tr>
                <td>${orderId}</td>
                <td>${customerName}</td>
                <td>${itemsCount} item${itemsCount !== 1 ? 's' : ''}</td>
                <td>₹${totalAmount.toFixed(2)}</td>
                <td>
                    <select onchange="updateOrderStatus('${order._id || ''}', this.value)">
                        <option value="pending" ${status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="cancelled" ${status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td>${paymentMethod}</td>
                <td>${paymentStatus}</td>
                <td>${formattedDate}</td>
                <td>
                    <button class="edit-btn" onclick="viewOrderDetails('${order._id || ''}')">View</button>
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * Update order status
 */
async function updateOrderStatus(orderId, status) {
    try {
        const token = getAuthToken();
        const res = await apiFetch(`/api/orders/${orderId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({ status })
        });
        
        if (res.ok) {
            showNotification('Order status updated successfully!');
        } else {
            alert('Failed to update order status');
            loadAdminOrders(); // Reload to revert changes
        }
    } catch (err) {
        console.error('Error updating order status:', err);
        alert('Failed to update order status');
        loadAdminOrders(); // Reload to revert changes
    }
}

/**
 * View order details
 */
function viewOrderDetails(orderId) {
    // For admin, fetch order details and show modal
    const token = getAuthToken();
    fetch(`${API_BASE}/api/orders/${orderId}`, {
        headers: {
            'Authorization': 'Bearer ' + token
        }
    })
    .then(res => res.json())
    .then(json => {
        if (json.success && json.data) {
            showOrderDetailsModal(json.data);
        } else {
            alert('Failed to load order details');
        }
    })
    .catch(err => {
        console.error('Error loading order details:', err);
        alert('Failed to load order details');
    });
}

/**
 * Search orders in admin
 */
function searchOrdersAdmin() {
    const searchTerm = document.getElementById('orderSearchAdmin')?.value.toLowerCase() || '';
    // This would need the orders data to be stored globally or re-fetch filtered
    // For now, just reload all and filter client-side
    loadAdminOrders();
}

/**
 * Filter orders by status in admin
 */
function filterOrdersAdmin() {
    const status = document.getElementById('statusFilterAdmin')?.value || '';
    // Similar to search, would need client-side filtering
    loadAdminOrders();
}

// ===========================
// USER ORDERS FUNCTIONS
// ===========================

/**
 * Load user orders
 */
async function loadUserOrders() {
    const container = document.getElementById('ordersContainer');
    container.innerHTML = '<div class="loading">Loading your orders...</div>';
    
    try {
        const token = getAuthToken();
        const res = await apiFetch('/api/orders', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        
        if (res.ok) {
            const json = await res.json();
            displayUserOrders(json.data || []);
        } else {
            container.innerHTML = '<div class="no-orders"><i class="fas fa-box-open"></i><h3>No orders found</h3><p>You haven\'t placed any orders yet.</p></div>';
        }
    } catch (err) {
        console.error('Error loading orders:', err);
        container.innerHTML = '<div class="error"><i class="fas fa-exclamation-triangle"></i><h3>Error loading orders</h3><p>Please try again later.</p></div>';
    }
}

/**
 * Display user orders
 */
function displayUserOrders(orders) {
    const container = document.getElementById('ordersContainer');
    
    if (orders.length === 0) {
        container.innerHTML = '<div class="no-orders"><i class="fas fa-box-open"></i><h3>No orders found</h3><p>You haven\'t placed any orders yet.</p></div>';
        return;
    }
    
    container.innerHTML = orders.map(order => {
        const orderId = (order._id || 'N/A').toString().slice(-8);
        const status = order.status || 'pending';
        const statusClass = status.toLowerCase();
        const orderDate = order.createdAt || order.orderDate || new Date();
        const formattedDate = new Date(orderDate).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const itemsList = order.items && order.items.length > 0 ? order.items.map(item => 
            `<div class="order-item">
                <img src="${item.product && item.product.image ? item.product.image : 'https://via.placeholder.com/60x80'}" alt="${item.product && item.product.title ? item.product.title : 'Book'}">
                <div class="item-details">
                    <h4>${item.product && item.product.title ? item.product.title : 'Unknown Book'}</h4>
                    <p>Quantity: ${item.quantity || 1} × ₹${item.price ? item.price.toFixed(2) : '0.00'}</p>
                </div>
            </div>`
        ).join('') : '<p>No items found</p>';
        
        const totalAmount = order.totalAmount || 0;
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div class="order-info">
                        <h3>Order #${orderId}</h3>
                        <p class="order-date"><i class="fas fa-calendar"></i> ${formattedDate}</p>
                    </div>
                    <div class="order-status status-${statusClass}">
                        <span>${status.charAt(0).toUpperCase() + status.slice(1)}</span>
                    </div>
                </div>
                
                <div class="order-items">
                    ${itemsList}
                </div>
                
                <div class="order-footer">
                    <div class="order-total">
                        <strong>Total: ₹${totalAmount.toFixed(2)}</strong>
                    </div>
                    <div class="order-actions">
                        <button class="btn btn-outline" onclick="viewOrderDetails('${order._id || ''}')">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Filter user orders
 */
function filterUserOrders() {
    // For now, just reload. Could be enhanced with client-side filtering
    loadUserOrders();
}

/**
 * View order details (user version)
 */
async function viewOrderDetails(orderId) {
    try {
        const token = getAuthToken();
        const res = await apiFetch(`/api/orders/${orderId}`, {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
        
        if (res.ok) {
            const json = await res.json();
            showOrderDetailsModal(json.data);
        } else {
            alert('Failed to load order details');
        }
    } catch (err) {
        console.error('Error loading order details:', err);
        alert('Failed to load order details');
    }
}

/**
 * Show order details modal
 */
function showOrderDetailsModal(order) {
    const modal = document.getElementById('orderDetailsModal');
    const content = document.getElementById('orderDetailsContent');
    
    const orderId = (order._id || 'N/A').toString().slice(-8);
    const orderDate = order.createdAt || order.orderDate || new Date();
    const formattedDate = new Date(orderDate).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const status = order.status || 'pending';
    const paymentMethod = order.paymentMethod || 'N/A';
    const paymentStatus = order.paymentStatus || 'pending';
    
    const itemsHtml = order.items && order.items.length > 0 ? order.items.map(item => `
        <div class="detail-item">
            <img src="${item.product && item.product.image ? item.product.image : 'https://via.placeholder.com/80x100'}" alt="${item.product && item.product.title ? item.product.title : 'Book'}">
            <div class="detail-item-info">
                <h4>${item.product && item.product.title ? item.product.title : 'Unknown Book'}</h4>
                <p><strong>Author:</strong> ${item.product && item.product.author ? item.product.author : 'Unknown'}</p>
                <p><strong>Quantity:</strong> ${item.quantity || 1}</p>
                <p><strong>Price:</strong> ₹${item.price ? item.price.toFixed(2) : '0.00'}</p>
                <p><strong>Subtotal:</strong> ₹${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</p>
            </div>
        </div>
    `).join('') : '<p>No items found</p>';
    
    const totalAmount = order.totalAmount || 0;
    
    content.innerHTML = `
        <div class="order-detail-header">
            <h3>Order #${orderId}</h3>
            <p><strong>Order Date:</strong> ${formattedDate}</p>
            <p><strong>Status:</strong> <span class="status-${status.toLowerCase()}">${status.charAt(0).toUpperCase() + status.slice(1)}</span></p>
            <p><strong>Payment Method:</strong> ${paymentMethod}</p>
            <p><strong>Payment Status:</strong> ${paymentStatus}</p>
        </div>
        
        <div class="order-detail-address">
            <h4>Shipping Address</h4>
            <p>${order.shippingAddress || 'Not provided'}</p>
        </div>
        
        <div class="order-detail-items">
            <h4>Items Ordered</h4>
            ${itemsHtml}
        </div>
        
        <div class="order-detail-total">
            <h4>Total Amount: ₹${totalAmount.toFixed(2)}</h4>
        </div>
    `;
    
    modal.style.display = 'flex';
}

/**
 * Close order details modal
 */
function closeOrderDetailsModal() {
    document.getElementById('orderDetailsModal').style.display = 'none';
}

// ===========================
// GENERAL EVENT LISTENERS
// ===========================

/**
 * Setup global event listeners
 */
function updateNavAuth() {
    const loginLink = document.querySelector('.login-btn');
    if (!loginLink) return;
    if (isAuthenticated()) {
        loginLink.textContent = 'Logout';
        loginLink.href = 'javascript:void(0)';
        loginLink.addEventListener('click', logout);
    } else {
        loginLink.textContent = 'Login';
        loginLink.href = 'login.html';
        loginLink.removeEventListener('click', logout);
    }
}

function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Auth forms: ensure handlers are attached even if inline handlers fail
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.removeEventListener('submit', handleLogin);
        loginForm.addEventListener('submit', handleLogin);
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.removeEventListener('submit', handleSignup);
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Clear error messages on input for login form
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    
    if (loginEmail) {
        loginEmail.addEventListener('input', () => {
            document.getElementById('loginEmailError').textContent = '';
            loginEmail.classList.remove('error');
        });
    }
    
    if (loginPassword) {
        loginPassword.addEventListener('input', () => {
            document.getElementById('loginPasswordError').textContent = '';
            loginPassword.classList.remove('error');
        });
    }
    
    // Clear error messages on input for signup form
    const signupFields = [
        { id: 'signupName', errorId: 'signupNameError' },
        { id: 'signupEmail', errorId: 'signupEmailError' },
        { id: 'signupPhone', errorId: 'signupPhoneError' },
        { id: 'signupPassword', errorId: 'signupPasswordError' },
        { id: 'confirmPassword', errorId: 'confirmPasswordError' }
    ];
    
    signupFields.forEach(({ id, errorId }) => {
        const field = document.getElementById(id);
        if (field) {
            field.addEventListener('input', () => {
                document.getElementById(errorId).textContent = '';
                field.classList.remove('error');
            });
        }
    });
    
    // Clear terms error on checkbox change
    const termsCheckbox = document.getElementById('termsCheckbox');
    if (termsCheckbox) {
        termsCheckbox.addEventListener('change', () => {
            document.getElementById('termsError').textContent = '';
            termsCheckbox.classList.remove('error');
        });
    }
    
    // Search functionality
    const searchInputs = [
        { id: 'navSearch', page: 'nav' },
        { id: 'searchBooks', page: 'books' }
    ];
    
    searchInputs.forEach(({ id }) => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('keyup', () => {
                if (document.getElementById('booksGrid')) {
                    displayBooks();
                }
            });
            
            // Navigate to books page when searching from nav
            if (id === 'navSearch') {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        const query = input.value;
                        window.location.href = `books.html?search=${query}`;
                    }
                });
            }
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    if (path.includes('index.html') || path.endsWith('/')) {
        initHomePage();
    } else if (path.includes('books.html')) {
        initBooksPage();
    } else if (path.includes('book-details.html')) {
        initBookDetailsPage();
    } else if (path.includes('cart.html')) {
        initCartPage();
    } else if (path.includes('checkout.html')) {
        initCheckoutPage();
    } else if (path.includes('orders.html')) {
        initOrdersPage();
    } else if (path.includes('login.html')) {
        // Initialize common UI for login/signup page
        initTheme();
        updateCartCount();
        setupEventListeners();
    } else if (path.includes('admin.html')) {
        initAdminPage();
    }

    // update navigation links according to auth state
    updateNavAuth();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
