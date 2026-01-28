# BOIPARA MongoDB Integration Setup

## Backend Setup

1. **Install Dependencies**
```bash
cd backend
npm install
```

2. **Setup MongoDB**
- Install MongoDB locally or use MongoDB Atlas
- Update `.env` file with your MongoDB connection string

3. **Start Backend Server**
```bash
npm run dev
```
Backend will run on http://localhost:5000

## Frontend Setup

1. **Install Dependencies** (if not already done)
```bash
npm install
```

2. **Start Frontend**
```bash
npm run dev
```
Frontend will run on http://localhost:5173

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Seller Routes
- GET `/api/seller/dashboard/stats` - Get seller statistics
- GET `/api/seller/orders` - Get seller orders
- PUT `/api/seller/orders/:orderId/status` - Update order status

### Books Routes
- GET `/api/books/seller` - Get seller's books
- POST `/api/books` - Add new book
- PUT `/api/books/:id` - Update book
- DELETE `/api/books/:id` - Delete book
- GET `/api/books` - Get all books (public)

### Orders Routes
- POST `/api/orders` - Create order
- GET `/api/orders/user` - Get user orders
- GET `/api/orders/all` - Get all orders (admin)

## Testing

1. **Register as Seller**
   - Go to login page
   - Select "Seller" role
   - Click "Sign Up"
   - Fill in store details

2. **Test Seller Dashboard**
   - Login as seller
   - Add books via form or bulk upload
   - View orders and manage inventory
   - Update order statuses

3. **Test API Integration**
   - All seller data now comes from MongoDB
   - Real-time updates across dashboard
   - Persistent data storage

## Environment Variables

Create `.env` file in backend directory:
```
MONGODB_URI=mongodb://localhost:27017/boipara
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

## Database Collections

- **users** - User accounts (customers, sellers, admins)
- **books** - Book inventory
- **orders** - Customer orders and seller orders

## Features Implemented

✅ MongoDB integration for seller admin
✅ JWT authentication
✅ Real-time seller dashboard
✅ Book management (CRUD operations)
✅ Order management
✅ Seller statistics
✅ API-driven data flow
✅ Error handling and validation