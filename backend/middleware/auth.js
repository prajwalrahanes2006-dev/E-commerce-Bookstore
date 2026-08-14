const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify JWT token
exports.protect = async (req, res, next) => {
  let token;
  
  // Check for token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ 
      success: false,
      message: 'Not authorized to access this route' 
    });
  }
  
  try {
    // Verify token
    // For development, accept dummy admin token
    if (token === 'admin-token-dummy') {
      req.user = await User.findOne({ email: 'admin@bookstore.com' }).select('-password');
      if (!req.user) {
        // Create admin user if not exists
        req.user = new User({
          name: 'Admin',
          email: 'admin@bookstore.com',
          password: 'admin123',
          role: 'admin'
        });
        await req.user.save();
      }
      return next();
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key_change_in_production');
    req.user = await User.findById(decoded.id).select('-password');
    
    if (!req.user) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }
    
    next();
  } catch (err) {
    return res.status(401).json({ 
      success: false,
      message: 'Token is not valid',
      error: err.message
    });
  }
};

// Middleware to check if user is admin
exports.admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  
  return res.status(403).json({ 
    success: false,
    message: 'Admin access required' 
  });
};
