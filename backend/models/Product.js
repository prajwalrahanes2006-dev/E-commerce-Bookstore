const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please provide product title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  price: { 
    type: Number, 
    required: [true, 'Please provide product price'],
    min: [0, 'Price cannot be negative']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  image: String,
  category: {
    type: String,
    default: 'general'
  },
  author: String,
  publisher: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: [{
    author: String,
    rating: Number,
    text: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  bestseller: {
    type: Boolean,
    default: false
  },
  stock: {
    type: Number,
    default: 100
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { 
  timestamps: true,
  collection: 'products'
});

module.exports = mongoose.model('Product', productSchema);
