// Set test environment BEFORE requiring anything
process.env.NODE_ENV = 'test';

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', 'backend', '.env') });

// Use a separate test database
const MONGO_URI = process.env.MONGO_URI.replace('/musemitra', '/musemitra_test');

const connectTestDB = async () => {
  await mongoose.connect(MONGO_URI);
};

const clearTestDB = async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
};

const closeTestDB = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
};

module.exports = { connectTestDB, clearTestDB, closeTestDB };
