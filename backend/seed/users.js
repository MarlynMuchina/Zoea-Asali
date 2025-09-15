// Sample users for seeding
const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'admin@zoea.com',
    password: bcrypt.hashSync('adminpass', 10),
    role: 'admin',
  },
  {
    name: 'Seller One',
    email: 'seller1@zoea.com',
    password: bcrypt.hashSync('sellerpass1', 10),
    role: 'seller',
  },
  {
    name: 'Seller Two',
    email: 'seller2@zoea.com',
    password: bcrypt.hashSync('sellerpass2', 10),
    role: 'seller',
  },
  {
    name: 'Buyer One',
    email: 'buyer1@zoea.com',
    password: bcrypt.hashSync('buyerpass1', 10),
    role: 'buyer',
  },
  {
    name: 'Buyer Two',
    email: 'buyer2@zoea.com',
    password: bcrypt.hashSync('buyerpass2', 10),
    role: 'buyer',
  }
];

module.exports = users;
