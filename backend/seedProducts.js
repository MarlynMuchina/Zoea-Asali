require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  // Bee Hives
  {
    name: "Langstroth Bee Hive",
    category: "Bee Hives",
    description: "Standard 10-frame Langstroth hive with deep hive body, frames, and foundation. Perfect for beginners and commercial beekeepers.",
    price: 12000,
    unit: "piece",
    stock: 25
  },
  {
    name: "Top Bar Bee Hive",
    category: "Bee Hives",
    description: "Traditional top bar hive design, ideal for natural beekeeping. Includes 30 top bars and screened bottom board.",
    price: 8500,
    unit: "piece",
    stock: 15
  },
  {
    name: "Nucleus Hive (Nuc Box)",
    category: "Bee Hives",
    description: "5-frame nucleus hive for starting new colonies or transporting bees. Includes ventilated cover.",
    price: 4500,
    unit: "piece",
    stock: 30
  },

  // Hive Accessories
  {
    name: "Bee Smoker - Large",
    category: "Hive Accessories",
    description: "High-quality stainless steel bee smoker with leather bellows. Essential for safe hive inspections.",
    price: 2500,
    unit: "piece",
    stock: 40
  },
  {
    name: "Hive Tool Set",
    category: "Hive Accessories",
    description: "Complete set including J-hook hive tool, pry bar tool, and frame puller. Stainless steel construction.",
    price: 1800,
    unit: "set",
    stock: 35
  },
  {
    name: "Bee Suit - Full Body",
    category: "Hive Accessories",
    description: "Professional ventilated bee suit with attached veil. Available in white. Sizes M, L, XL.",
    price: 6500,
    unit: "piece",
    stock: 20
  },
  {
    name: "Bee Gloves - Leather",
    category: "Hive Accessories",
    description: "Genuine leather bee gloves with long canvas cuffs. Provides excellent protection and dexterity.",
    price: 1200,
    unit: "pair",
    stock: 50
  },
  {
    name: "Queen Excluder",
    category: "Hive Accessories",
    description: "Zinc-coated queen excluder to keep queen in brood chamber. Fits standard Langstroth hives.",
    price: 800,
    unit: "piece",
    stock: 45
  },
  {
    name: "Hive Frames with Foundation",
    category: "Hive Accessories",
    description: "Pre-assembled wooden frames with wired foundation. Pack of 10 frames.",
    price: 2200,
    unit: "pack",
    stock: 60
  },

  // Honey Products
  {
    name: "Raw Forest Honey",
    category: "Honey Products",
    description: "Pure, unprocessed honey harvested from Masangyangu Forests. Rich in natural enzymes and antioxidants.",
    price: 1500,
    unit: "kg",
    stock: 100
  },
  {
    name: "Acacia Honey",
    category: "Honey Products",
    description: "Light-colored, mild-flavored honey from acacia flowers. Slow to crystallize, perfect for table use.",
    price: 1800,
    unit: "kg",
    stock: 75
  },
  {
    name: "Wildflower Honey",
    category: "Honey Products",
    description: "Multi-floral honey with complex flavor profile from various forest wildflowers.",
    price: 1600,
    unit: "kg",
    stock: 80
  },
  {
    name: "Honeycomb Sections",
    category: "Honey Products",
    description: "Natural beeswax comb filled with honey. Cut into convenient 200g sections.",
    price: 2000,
    unit: "200g section",
    stock: 40
  },
  {
    name: "Beeswax Blocks",
    category: "Honey Products",
    description: "Pure, filtered beeswax blocks. Perfect for cosmetics, candles, and wood finishing.",
    price: 1200,
    unit: "500g block",
    stock: 30
  },
  {
    name: "Propolis Tincture",
    category: "Honey Products",
    description: "Natural bee propolis extract in alcohol solution. Known for its antimicrobial properties.",
    price: 2500,
    unit: "50ml bottle",
    stock: 25
  },

  // Special Offers
  {
    name: "Beginner Beekeeper Starter Kit",
    category: "Special Offers",
    description: "Complete starter package: 1 Langstroth hive, bee suit, smoker, hive tool, and beginner's guide book.",
    price: 18000,
    unit: "kit",
    stock: 10
  },
  {
    name: "Honey Harvest Bundle",
    category: "Special Offers",
    description: "Special bundle: 2kg Raw Forest Honey + 1kg Acacia Honey + 2 Honeycomb sections. Perfect for gifts!",
    price: 6500,
    unit: "bundle",
    stock: 20
  },
  {
    name: "Hive Maintenance Kit",
    category: "Special Offers",
    description: "Annual maintenance bundle: 20 frames with foundation, queen excluder, and hive tool set.",
    price: 5500,
    unit: "kit",
    stock: 15
  }
];

async function seedProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zoea-asali');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    const insertedProducts = await Product.insertMany(products);
    console.log(`Seeded ${insertedProducts.length} products successfully`);

    // Display seeded products
    console.log('\nSeeded Products:');
    insertedProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}) - KES ${product.price}/${product.unit}`);
    });

  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
  }
}

// Run the seeding function
if (require.main === module) {
  seedProducts();
}

module.exports = seedProducts;
