const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Use MongoDB URI from environment or default to local
    const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/bookstore_db';
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✓ MongoDB connected: ${conn.connection.host}`);
    console.log(`✓ Database: ${conn.connection.name}`);
    
    return conn;
  } catch (error) {
    console.error(`✗ MongoDB Connection Error: ${error.message}`);
    
    // Try to connect to local MongoDB if connection fails
    if (error.message.includes('connect ECONNREFUSED')) {
      console.log('Attempting to connect to local MongoDB...');
      try {
        const localConn = await mongoose.connect('mongodb://127.0.0.1:27017/bookstore_db', {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        });
        console.log('✓ Local MongoDB connected successfully');
        return localConn;
      } catch (localError) {
        console.error('✗ Local MongoDB also failed:', localError.message);
        process.exit(1);
      }
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;
