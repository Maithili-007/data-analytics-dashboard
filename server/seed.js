const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

// Helper: random item from array
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helper: random int between min and max (inclusive)
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Helper: random date within last 6 months
const randomDate = () => {
  const now = new Date();
  const sixMonthsAgo = new Date(now);
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  return new Date(
    sixMonthsAgo.getTime() +
    Math.random() * (now.getTime() - sixMonthsAgo.getTime())
  );
};

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data.');

    // --- Users ---
    const hashedAdmin = await bcrypt.hash('admin123', 10);
    const hashedUser = await bcrypt.hash('user123', 10);

    const users = await User.insertMany([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedAdmin,
        role: 'admin',
        createdAt: new Date('2024-09-15'),
      },
      {
        name: 'Maithili Patel',
        email: 'user@example.com',
        password: hashedUser,
        role: 'user',
        createdAt: new Date('2024-10-20'),
      },
    ]);
    console.log(`Seeded ${users.length} users.`);

    // --- Products ---
    const products = await Product.insertMany([
      { name: 'Wireless Headphones', category: 'Electronics', price: 79.99 },
      { name: 'Smartphone Case', category: 'Electronics', price: 24.99 },
      { name: 'Running Shoes', category: 'Clothing', price: 119.99 },
      { name: 'Cotton T-Shirt', category: 'Clothing', price: 29.99 },
      { name: 'JavaScript Guide', category: 'Books', price: 44.99 },
      { name: 'Design Patterns', category: 'Books', price: 39.99 },
    ]);
    console.log(`Seeded ${products.length} products.`);

    // --- Orders ---
    const statuses = ['completed', 'pending', 'cancelled'];
    const orders = [];

    for (let i = 0; i < 60; i++) {
      const user = pick(users);
      const product = pick(products);
      const quantity = randInt(1, 3);
      const totalAmount = +(product.price * quantity).toFixed(2);

      orders.push({
        user: user._id,
        product: product._id,
        productName: product.name,
        category: product.category,
        price: product.price,
        quantity,
        totalAmount,
        status: pick(statuses),
        createdAt: randomDate(),
      });
    }

    await Order.insertMany(orders);
    console.log(`Seeded ${orders.length} orders.`);

    console.log('\nSeed completed successfully!');
    console.log('Admin login: admin@example.com / admin123');
    console.log('User login:  user@example.com / user123');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seedDB();
