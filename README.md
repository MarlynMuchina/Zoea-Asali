# Zoea Asali E-Shop

A role-based e-commerce platform for Masangyangu Forests Ltd, specializing in beekeeping products and honey. Built with React, Vite, Tailwind CSS (frontend), Node.js, Express, and MongoDB (backend).

## Features
- **Role-based authentication**: Buyer and Admin (company as seller)
- **Product catalog**: Bee Hives, Hive Accessories, Honey Products, Special Offers
- **Buyer features**: Browse products, search/filter, cart management, order tracking, purchase history
- **Admin features**: Product CRUD operations, order management, buyer management, sales monitoring
- **Shopping cart & checkout**: Add/remove items, place orders with status tracking
- **Secure authentication**: JWT-based with bcrypt password hashing

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or Atlas)

### Backend Setup
1. Navigate to `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/zoea-asali
   JWT_SECRET=your_jwt_secret_here
   PORT=5000
   ```
4. Seed the database with products:
   ```sh
   node seedProducts.js
   ```
5. Start the backend server:
   ```sh
   npm start
   ```

### Frontend Setup
1. Navigate to `frontend` folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the frontend dev server:
   ```sh
   npm run dev
   ```

## Usage
- **Buyers**: Register/login, browse products by category, search/filter, add to cart, checkout, track orders
- **Admin**: Login to admin dashboard, manage all products, view/update order status, manage buyers

## Database Schema
- **Users**: name, email, password, role (buyer/admin)
- **Products**: name, description, category, price, unit, stock
- **Orders**: buyerId, items[], totalAmount, status (pending/confirmed/shipped/delivered)
- **Cart**: buyerId, items[] (optional, for persistent cart)

## API Endpoints
- `/api/auth` - Registration, login
- `/api/products` - Product CRUD, search, filter
- `/api/orders` - Order management
- `/api/cart` - Cart management

## Technologies
- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express, MongoDB

## License
MIT
