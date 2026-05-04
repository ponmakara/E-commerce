# E-Commerce Full Stack Application

A complete e-commerce application built with Node.js, Express, MongoDB, and React.

## Features

### Backend (Node.js/Express)
- **User Authentication**: Register, Login, JWT tokens
- **User Roles**: Admin and Customer roles
- **Product Management**: CRUD operations for products
- **Shopping Cart**: Add, update, remove items
- **Order Management**: Create and manage orders
- **Security**: Password hashing, JWT authentication, input validation
- **File Upload**: Support for product images
- **RESTful API**: Well-structured API endpoints

### Frontend (React/TypeScript)
- **Modern UI**: Built with Tailwind CSS
- **Responsive Design**: Mobile-friendly interface
- **State Management**: React Context API
- **Routing**: React Router for navigation
- **Authentication**: Login/Register forms
- **Product Catalog**: Browse and search products
- **Shopping Cart**: Real-time cart management
- **Checkout Process**: Complete order flow
- **Order History**: View past orders

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- Express Validator for input validation

### Frontend
- React with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Lucide React for icons
- Axios for API calls
- Context API for state management

## Project Structure

```
E-commers/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   ├── server.js
│   └── seed.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   └── ProductCard.tsx
│   │   ├── context/
│   │   │   ├── AuthContext.tsx
│   │   │   └── CartContext.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Products.tsx
│   │   │   ├── ProductDetail.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Checkout.tsx
│   │   │   └── OrderSuccess.tsx
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Seed the database with sample products:
```bash
npm run seed
```

5. Start the backend server:
```bash
npm run dev
```

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the API URL:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will be running on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Products
- `GET /api/products` - Get all products (with pagination, search, filtering)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/top` - Get top rated products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:productId` - Update cart item quantity
- `DELETE /api/cart/:productId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/myorders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/pay` - Update order to paid
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Users
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID (Admin only)
- `PUT /api/users/:id` - Update user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)

## Default Admin Account

After seeding the database, you can use the following admin account:
- **Email**: admin@ecommerce.com
- **Password**: admin123

## Features Implemented

### ✅ Core Features
- [x] User registration and login
- [x] Product catalog with search and filtering
- [x] Shopping cart functionality
- [x] Checkout process
- [x] Order management
- [x] Admin panel for product management
- [x] Responsive design

### ✅ Security Features
- [x] JWT authentication
- [x] Password hashing with bcrypt
- [x] Input validation
- [x] Role-based access control
- [x] Protected routes

### 🚀 Future Enhancements
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Discount codes and coupons
- [ ] Email notifications
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product image upload
- [ ] Advanced search with filters
- [ ] Order tracking
- [ ] User dashboard

## Deployment

### Backend Deployment (Render/Railway)
1. Set environment variables in deployment platform
2. Connect to MongoDB Atlas
3. Deploy the Node.js application

### Frontend Deployment (Vercel/Netlify)
1. Set the API URL environment variable
2. Build the React application
3. Deploy to hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.

## Support

For any questions or support, please contact:
- Email: support@ecommerce.com
- Phone: 1-800-123-4567
