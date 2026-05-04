const bcrypt = require('bcryptjs');
const pool = require('./config/database');
require('dotenv').config();

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Over-ear Bluetooth headphones with active noise cancellation, 30-hour battery life, fast USB-C charging, and plush memory-foam ear cups for long listening sessions.',
    price: 229.99,
    category: 'electronics',
    brand: 'SoundCore Pro',
    countInStock: 18,
    rating: 4.7,
    numReviews: 148,
    featured: true,
    image: ''
  },
  {
    name: 'Smart Watch',
    description: 'AMOLED smartwatch with all-day heart-rate tracking, built-in GPS, sleep insights, waterproof design, and seamless iPhone and Android notifications.',
    price: 319.99,
    category: 'electronics',
    brand: 'Vertex',
    countInStock: 14,
    rating: 4.6,
    numReviews: 96,
    featured: true,
    image: ''
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Mid-weight organic cotton tee with a relaxed fit, soft enzyme wash, reinforced collar, and everyday colors that pair easily with denim or joggers.',
    price: 34.99,
    category: 'clothing',
    brand: 'North Thread',
    countInStock: 64,
    rating: 4.4,
    numReviews: 212,
    featured: false,
    image: ''
  },
  {
    name: 'JavaScript Programming Book',
    description: 'Modern JavaScript handbook covering ES2025 syntax, async workflows, API integration, testing, and practical full-stack examples for real projects.',
    price: 54.99,
    category: 'books',
    brand: 'CodeHouse Press',
    countInStock: 32,
    rating: 4.8,
    numReviews: 173,
    featured: true,
    image: ''
  },
  {
    name: 'Yoga Mat',
    description: '6mm non-slip yoga mat with alignment markings, sweat-resistant texture, and dense cushioning for home workouts, Pilates, and studio classes.',
    price: 42.99,
    category: 'sports',
    brand: 'BalanceLab',
    countInStock: 41,
    rating: 4.5,
    numReviews: 119,
    featured: false,
    image: ''
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable drip coffee maker with thermal carafe, brew-strength control, auto-start timer, and reusable mesh filter for busy mornings.',
    price: 109.99,
    category: 'home',
    brand: 'BrewMaster',
    countInStock: 16,
    rating: 4.6,
    numReviews: 204,
    featured: true,
    image: ''
  },
  {
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop riser with ventilated design, fold-flat portability, and stable silicone grips for desks and remote work setups.',
    price: 59.99,
    category: 'electronics',
    brand: 'DeskForge',
    countInStock: 37,
    rating: 4.5,
    numReviews: 88,
    featured: false,
    image: ''
  },
  {
    name: 'Running Shoes',
    description: 'Neutral daily running shoes with responsive foam cushioning, breathable engineered mesh, and durable rubber outsole built for road miles.',
    price: 139.99,
    category: 'sports',
    brand: 'StrideOne',
    countInStock: 26,
    rating: 4.7,
    numReviews: 261,
    featured: true,
    image: ''
  },
  {
    name: 'Winter Jacket',
    description: 'Insulated winter parka with water-resistant shell, fleece-lined hood, storm cuffs, and deep utility pockets for cold commutes and travel.',
    price: 174.99,
    category: 'clothing',
    brand: 'Summit Trail',
    countInStock: 12,
    rating: 4.6,
    numReviews: 73,
    featured: false,
    image: ''
  },
  {
    name: 'Desk Lamp',
    description: 'Slim LED desk lamp with touch controls, adjustable color temperature, USB charging port, and flicker-free light for late-night study sessions.',
    price: 39.99,
    category: 'home',
    brand: 'Luma Home',
    countInStock: 48,
    rating: 4.3,
    numReviews: 65,
    featured: false,
    image: ''
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with silent switches, precise optical tracking, multi-device pairing, and up to two months of battery life.',
    price: 49.99,
    category: 'electronics',
    brand: 'ClickPro',
    countInStock: 52,
    rating: 4.4,
    numReviews: 184,
    featured: false,
    image: ''
  },
  {
    name: 'Backpack',
    description: 'Commuter backpack with padded 16-inch laptop sleeve, weather-resistant fabric, luggage strap, and smart internal pockets for daily carry.',
    price: 79.99,
    category: 'other',
    brand: 'Roam Supply',
    countInStock: 29,
    rating: 4.6,
    numReviews: 141,
    featured: false,
    image: ''
  },
  {
    name: 'Apple AirPods Pro (2nd Gen)',
    description: 'Popular premium true wireless earbuds with active noise cancellation, adaptive audio, transparency mode, personalized spatial audio, and a MagSafe charging case.',
    price: 249.99,
    category: 'electronics',
    brand: 'Apple',
    countInStock: 24,
    rating: 4.8,
    numReviews: 3250,
    featured: true,
    image: ''
  }
];

const seedDatabase = async () => {
  let connection;

  try {
    connection = await pool.getConnection();
    console.log('Connected to MySQL');

    await connection.beginTransaction();

    await connection.execute('DELETE FROM products');
    console.log('Cleared existing products');

    for (const product of sampleProducts) {
      await connection.execute(
        `
          INSERT INTO products (
            name, description, price, category, image, brand, count_in_stock,
            rating, num_reviews, featured, created_at, updated_at
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
        `,
        [
          product.name,
          product.description,
          product.price,
          product.category,
          product.image,
          product.brand,
          product.countInStock,
          product.rating,
          product.numReviews,
          product.featured,
        ]
      );
    }
    console.log('Sample products inserted');

    const [adminRows] = await connection.execute(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      ['admin@ecommerce.com']
    );

    if (adminRows.length === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await connection.execute(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Admin User', 'admin@ecommerce.com', hashedPassword, 'admin']
      );
      console.log('Admin user created');
    }

    await connection.commit();
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    if (connection) {
      connection.release();
    }
    await pool.end();
  }
};

seedDatabase();
