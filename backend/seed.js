const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');
const Review = require('./models/Review');
const ContactInfo = require('./models/ContactInfo');

dotenv.config();

const menuItems = [
  {
    name: 'Caramel Latte',
    emoji: '☕',
    description: 'Rich espresso with caramel drizzle',
    price: 170,
    category: 'coffee',
    popular: true,
    order: 1
  },
  {
    name: 'Cold Brew',
    emoji: '🧊',
    description: 'Slow-steeped 12hrs',
    price: 180,
    category: 'coffee',
    popular: false,
    order: 2
  },
  {
    name: 'Margherita Pizza',
    emoji: '🍕',
    description: 'Stone baked, fresh basil',
    price: 280,
    category: 'food',
    popular: false,
    order: 3
  },
  {
    name: 'Loaded Nachos',
    emoji: '🌮',
    description: 'House special sauce',
    price: 220,
    category: 'food',
    popular: true,
    order: 4
  },
  {
    name: 'Brownie Sundae',
    emoji: '🍫',
    description: 'Warm brownie + vanilla scoop',
    price: 200,
    category: 'desserts',
    popular: true,
    order: 5
  },
  {
    name: 'Waffles',
    emoji: '🧇',
    description: 'Belgian style, maple syrup',
    price: 220,
    category: 'desserts',
    popular: false,
    order: 6
  }
];

const reviews = [
  {
    initials: 'RS',
    name: 'Rohit S.',
    stars: 5,
    text: 'Best café in Ambernath. The brownie sundae is absolutely divine. Must visit!',
    source: 'Google'
  },
  {
    initials: 'PM',
    name: 'Priya M.',
    stars: 5,
    text: 'Peach iced tea is a game changer. Loved the vibe and the coffee here!',
    source: 'Google'
  },
  {
    initials: 'AT',
    name: 'Aakash T.',
    stars: 5,
    text: 'Loaded nachos were incredible. Hidden gem of Ambernath — great ambience!',
    source: 'Google'
  }
];

const contactInfo = {
  cafeName: 'Snickerdoodle Coffeeworks',
  address: 'Shop No. 3, Swami Samarth Chowk, Ambernath East, Maharashtra',
  phones: ['+91 93223 36207', '+91 73877 28806'],
  email: 'jayeshjadhav.5672@gmail.com',
  hours: 'Mon–Sun: 4:00 PM – 11:00 PM',
  links: {
    zomato: '#',
    swiggy: '#',
    whatsapp: '#'
  }
};

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await MenuItem.deleteMany({});
    await Review.deleteMany({});
    await ContactInfo.deleteMany({});
    console.log('Cleared existing data');

    // Seed
    await MenuItem.insertMany(menuItems);
    console.log('✅ Seeded 6 menu items');

    await Review.insertMany(reviews);
    console.log('✅ Seeded 3 reviews');

    await ContactInfo.create(contactInfo);
    console.log('✅ Seeded contact info');

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDB();
