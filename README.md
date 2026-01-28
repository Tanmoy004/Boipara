
  # BOIPARA(SANDIP)

  This is a code bundle for BOIPARA(SANDIP). The original project is available at https://www.figma.com/design/IanHiIL9PtbWdlcUZgE3np/BOIPARA-SANDIP-.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  

BOIPARA README FILE (ALL WORKFLOWS) 
# BOI PARA - E-Commerce Platform for Books 
##        
Project Overview 
**BOI PARA** is a comprehensive e-commerce platform for books that connects offline bookstores 
in Kolkata (particularly from the famous College Street book market) with customers across India. 
The platform features a College Street-inspired vintage theme and caters to students, parents, 
academics, competitive exam aspirants, and book collectors. 
### Key Features - Multi-role system (Customer, Seller, Admin) - Book browsing with advanced filters - Shopping cart and wishlist functionality - Complete checkout and payment flow - Order management system - Seller dashboard for inventory management - Admin dashboard with full platform control - Buyback system for previously sold books - Notification system - Invoice generation - Stock management - Guest browsing capability - Location-based delivery --- 
##    
User Roles 
### 1. **Customer** (Default Role) - Browse and search books - Add items to cart and wishlist 
- Place orders and make payments - Track order status - View order history and download invoices - Sell books back through buyback system - Manage profile and delivery addresses 
### 2. **Seller** (Store Owner) - Upload books individually or via bulk upload (Excel/CSV) - Manage inventory and stock levels - View and process incoming orders - Update order status (Processing → Shipped → Delivered) - Track sales and revenue - Purchase buyback books from the platform - Manage store profile 
### 3. **Admin** (Platform Administrator) - Full access to all platform features - Manage all books (approve, edit, remove/restore) - Oversee all orders across sellers - Manage buyback requests - Configure platform settings (shipping charges, free shipping threshold) - View platform analytics - Manage user accounts --- 
##      
Authentication & Access Control 
### Registration & Login Flow 
1. **New User Registration** - User visits `/login` page 
- Clicks "Sign up" option - Enters: Name, Email, Password, Phone, Location - Selects role: Customer or Seller - Account is created with selected role 
2. **Login Process** - User enters email and password - System validates credentials - User is redirected based on role: - Customer → Home page - Seller → Seller Dashboard - Admin → Admin Dashboard 
3. **Protected Routes** - `/seller/*` routes: Only accessible to sellers - `/admin/*` routes: Only accessible to admins - `/orders`, `/profile`, `/cart`: Require authentication - Unauthorized access redirects to login page 
4. **Guest Browsing** - Guests can browse books, view details, and search - Must sign in to add to cart, wishlist, or purchase --- 
##              
Book Discovery & Browsing Workflow 
### 1. **Homepage (`/`)** - **Hero Section**: Welcome message with featured categories - **Featured Categories**: Quick access to Academic, Engineering, Medical, etc. - **Bestsellers Section**: Top-selling books 
- **New Arrivals**: Recently added books - **Special Collections**: Rare & Vintage books 
### 2. **Browse Page (`/browse`)** - **Search**: By book name, author, subject, or ISBN - **Filters**: - Category (Academic, Engineering, Medical, Competitive Exams, etc.) - Condition (New, Like-New, Used) - Price range - Bestsellers only - Location-based sellers - **Sort Options**: - Price: Low to High / High to Low - Newest First - Rating - **Grid View**: Book cards with image, title, price, condition badge - **Removed Books**: Hidden from customer view (visible only to admin/seller) 
### 3. **Product Page (`/product/:id`)** - **Book Details**: - Multiple images with gallery (up to 3 images) - Title, Author, ISBN, Publisher, Language - Price (original + discount if applicable) - Condition badge (New/Like-New/Used) - Stock availability - Detailed description - **Seller Information**: - Store name - Years in business - Location - Trust indicators 
- **Actions**: - Add to Cart - Buy Now (direct checkout) - Add to Wishlist - Share - **Shipping Info**: Free shipping on orders ₹500+, else ₹40 - **Seller/Admin Actions**: - Edit book details - Update stock - Remove book --- 
##       
Shopping Cart & Wishlist Workflow 
### Shopping Cart (`/cart`) 
1. **Adding Items**: - Click "Add to Cart" on product page - Item added with quantity = 1 - Toast notification confirms addition - Cart icon shows updated count 
2. **Cart Management**: - **Increase/Decrease Quantity**: +/- buttons (respects stock limits) - **Remove Items**: Individual item removal - **Clear Cart**: Remove all items at once - **Price Calculation**: - Subtotal = Sum of (Price × Quantity) for all items - Shipping = ₹40 if subtotal < ₹500, else ₹0 - Total = Subtotal + Shipping 
3. **Cart Limitations**: - Cannot exceed available stock - Out-of-stock items cannot be added - Removed books automatically disappear from cart 
4. **Proceed to Checkout**: - Click "Proceed to Checkout" - Redirects to `/checkout` 
### Wishlist (`/wishlist`) 
1. **Adding Items**: - Click heart icon on product page or browse cards - Item saved to wishlist - Heart icon turns filled/highlighted 
2. **Wishlist Features**: - View all saved books - Quick "Add to Cart" from wishlist - Remove from wishlist - Price drop notifications (future feature) --- 
##       
Checkout & Payment Workflow 
### Checkout Process (`/checkout`) 
**Step 1: Review Cart** - Display all cart items with images, titles, quantities - Show pricing breakdown - Cannot proceed if cart is empty 
**Step 2: Delivery Address** - Customer enters or selects saved address: - Full Name - Phone Number - Address Line 1 & 2 - City, State, Pincode - Landmark (optional) - Address validation before proceeding 
**Step 3: Payment Method Selection** - **Cash on Delivery (COD)** - No upfront payment - Pay when order is delivered - **Online Payment** (Mock Implementation) - UPI - Credit/Debit Card - Net Banking - Wallets 
**Step 4: Place Order** - Click "Place Order" button - System processes order: - Generates unique Order ID (e.g., ORD-1738071234567) - Creates order record with: - Order date & time - Customer details - Delivery address - Items list with quantities - Total amount - Payment method 
- Initial status: "Pending" - Deducts stock for each item - Clears customer's cart - Creates notifications for: - Customer: Order confirmation - Seller: New order received - Admin: New order notification 
**Step 5: Order Confirmation** - Success message displayed - Order ID shown - Redirects to `/orders` page - Email confirmation sent (mock) --- 
##        
Order Processing Workflow (Multi-Role) 
### Order Lifecycle Stages 
1. **Pending** → 2. **Processing** → 3. **Shipped** → 4. **Delivered** / **Cancelled** --- 
###      
Customer Perspective (`/orders`) 
**View Orders** - List of all orders (newest first) - Each order shows: - Order ID, Date, Status - Items purchased (images, titles, quantities) - Total amount 
- Delivery address - Estimated delivery date 
**Order Status Tracking** - **Pending**: Order placed, awaiting seller confirmation - **Processing**: Seller is preparing the order - **Shipped**: Order dispatched, tracking details available - **Delivered**: Order successfully delivered - **Cancelled**: Order cancelled by seller/admin 
**Order Actions** - **View Details**: Expandable accordion for full order info - **Download Invoice**: PDF invoice generation - **Track Order**: Status timeline - **Contact Seller**: Get seller contact info - **Cancel Request**: Request cancellation (if order not shipped) 
**Notifications Received** - "Order Placed Successfully" - "Order Confirmed by Seller" - "Order Shipped - Tracking: XYZ123" - "Order Delivered - Thank you!" - "Order Cancelled - Refund processed" --- 
###           
Seller Perspective (`/seller/dashboard`) 
**Dashboard Overview** - Total orders received - Pending orders count 
- Total revenue - Low stock alerts 
**Orders Tab** - View all orders containing seller's books - Filter by status: All / Pending / Processing / Shipped / Delivered - Each order displays: - Order ID, Customer name - Items (only seller's books from multi-seller orders) - Order date, Amount - Delivery address - Current status 
**Order Processing Actions** 
1. **New Order (Pending)**: - Seller receives notification - Reviews order details - Clicks "Start Processing" - Status changes: Pending → Processing - Customer is notified 
2. **Prepare Order (Processing)**: - Seller packs the books - Arranges shipping/courier - Enters tracking number (optional) - Clicks "Mark as Shipped" - Status changes: Processing → Shipped - Customer receives tracking info notification 
3. **Shipped Order**: - Order is in transit 
- Seller can update tracking details - Waits for delivery confirmation 
4. **Delivery Confirmation**: - Seller/Admin marks as "Delivered" - Status changes: Shipped → Delivered - Customer receives delivery notification - Order completes 
5. **Cancellation**: - Seller can cancel if order cannot be fulfilled - Must provide reason - Stock is restored - Customer is refunded (if prepaid) - Customer notified 
**Inventory Management** - **Add New Book**: - Upload book details individually - Add up to 3 images - Set price, stock, condition - Book appears in browse after approval (if required) - **Bulk Upload**: - Download CSV/Excel template - Fill book details in spreadsheet - Upload file - System parses and adds books - Validation errors displayed - **Edit Book**: 
- Update price, stock, description - Change images - Mark as discontinued - **Stock Management**: - View stock levels - Low stock alerts (< 5 units) - Update stock quantities - Track stock movements 
**Buyback Purchases** - View available buyback books - Purchase books bought back by platform - Add to seller inventory - Resell at marked-up price 
**Notifications Received** - "New Order Received - Order #123" - "Low Stock Alert - Book XYZ" - "Customer Cancelled Order #123" - "New Buyback Books Available" --- 
###   
Admin Perspective (`/admin/dashboard`) 
**Dashboard Overview** - Total platform orders - Total revenue - Active sellers count - Total books listed 
- Buyback requests pending 
**Orders Management** - View **ALL** orders from all sellers - Filter by: - Status - Date range - Seller - Customer - **Full Control**: - Override order status - Cancel any order - Assign to different seller - Resolve disputes 
**Book Management** - View all books on platform - **Approve/Reject** new book listings - **Edit** any book details - **Remove Books**:  - Hides book from customer-facing pages - Book still visible in admin panel with "Removed" badge - Can be restored anytime - **Restore Books**:  - Makes removed book visible again - Appears in browse/search results - **Bulk Actions**: Remove/restore multiple books 
**Seller Management** - View all registered sellers - Approve new seller accounts 
- Suspend/activate seller accounts - View seller performance metrics - Handle seller disputes 
**Buyback System** - View buyback requests from customers - **Approval Process**: 
1. Customer submits book for buyback 
2. Admin reviews condition, ISBN match, original purchase 
3. Approves or rejects with reason 
4. If approved, amount credited to customer 
5. Book added to buyback inventory - Make buyback books available to sellers 
**Platform Settings** - Configure shipping charges - Set free shipping threshold (currently ₹500) - Manage payment gateways - Set commission rates - Update terms & policies - Configure notification templates 
**Analytics & Reports** - Sales reports (daily, weekly, monthly) - Top-selling books - Revenue by category - Seller performance - Customer demographics - Inventory turnover 
**Notifications Received** 
- "New Order Placed - Order #123" - "New Buyback Request - Review Required" - "New Seller Registration - Approval Needed" - "Low Platform Stock Alert" - "Customer Support Query" --- 
##    
Buyback System Workflow 
### Customer Selling Books (`/buyback`) 
**Step 1: Submit Buyback Request** - Customer navigates to `/buyback` - Fills form: - Book title - Author - ISBN (must match original purchase) - Condition (with photos) - Expected price - Uploads book images (up to 3) - Submits request 
**Step 2: Verification** - System checks: - ISBN exists in platform database - Book was previously sold on platform - Customer's book number matches - Creates buyback request with status "Pending" 
**Step 3: Admin Review** 
- Admin receives notification - Reviews: - Book condition from images - Original sale price - Current market value - Customer's asking price - Makes decision: - **Approve**: Sets buyback price, processes payment - **Reject**: Provides reason, notifies customer 
**Step 4: Completion** - If approved: - Amount credited to customer wallet/account - Book added to buyback inventory - Customer notified - Book becomes available for sellers to purchase 
### Seller Purchasing Buyback Books - Sellers view buyback inventory - Purchase at wholesale price (lower than resale) - Books added to seller's inventory - Seller can list with markup for resale --- 
##     
Notification System 
### Notification Types 
1. **Order Notifications** (Blue) - Order placed, confirmed, shipped, delivered, cancelled 
2. **Promotion Notifications** (Purple) - Special offers, discounts, sales 
3. **Wishlist Notifications** (Pink) - Price drops, back in stock alerts 
4. **Buyback Notifications** (Green) - Buyback request approved/rejected - New buyback books available 
5. **System Notifications** (Orange) - Account updates, policy changes - Low stock alerts (sellers) - Platform announcements 
### Notification Features - **Real-time Display**: Badge with unread count on bell icon - **Notification Panel**: Dropdown showing all notifications - **Status Indicators**:  - Unread: Highlighted background + dot indicator - Read: Normal background - **Actions**: - Click notification → Navigate to relevant page - Mark individual as read - Mark all as read - Delete notification - **Persistence**: Stored in localStorage - **Synchronization**: Order status changes trigger notifications for all involved parties 
### Notification Flow Example (Order Placed) 
1. Customer places order 
2. **Customer receives**: "Order #123 placed successfully" 
3. **Seller receives**: "New order #123 received" 
4. **Admin receives**: "New order #123 on platform" --- 
##      
Invoice Generation 
### Automatic Invoice Creation - Generated when order is placed - Available immediately in order details - Downloadable as PDF (mock) 
### Invoice Contents - **Header**: BOI PARA logo and branding - **Invoice Details**:  - Invoice number (matches Order ID) - Invoice date - Order date - **Customer Details**: - Name, phone, email - Billing address - **Seller Details**: - Store name, location - **Items Table**: - Book title, author - Quantity, unit price - Subtotal per item - **Pricing Breakdown**: - Subtotal - Shipping charges 
- Total amount - **Payment Info**: Method used (COD/Online) - **Footer**: Terms, return policy, contact info --- 
##     
Location-Based Features 
### Location Selector - **Default**: User's registered location - **Change Location**:  - Click location widget in navbar - Select from dropdown of Kolkata areas - Changes delivery estimates and seller preferences - **Delivery Estimates**: - Local (same area): 1-2 days - Kolkata: 2-3 days - West Bengal: 3-5 days - India: 5-7 days 
### Location Impact - Shipping cost calculation - Seller preference in search results - Delivery time estimates - COD availability --- 
##      
Profile Management (`/profile`) 
### Customer Profile 
- **Personal Information**: - Name, email, phone - Location - Account creation date - **Saved Addresses**: - Add multiple addresses - Set default address - Edit/delete addresses - **Order History**: Quick access to past orders - **Wishlist**: Saved books count - **Account Settings**: - Change password - Email preferences - Notification settings 
### Seller Profile - **Store Information**: - Store name - Owner name - Years in business - Location - Contact details - **Business Metrics**: - Total books listed - Total sales - Average rating - **Bank Details**: For payment settlements - **Documents**: GST, business license (if required) 
### Admin Profile - **Personal Details** 
- **Admin Privileges**: List of accessible features - **Activity Log**: Recent admin actions - **Settings Access**: Quick link to platform settings --- 
##       
Design & Theme 
### College Street Inspiration - **Color Palette**: - Primary: #2C1810 (Deep Brown) - old book color - Secondary: #8B6F47 (Leather Brown) - Accent: #D4AF37 (Gold) - vintage elegance - Background: #F5E6D3 (Aged Paper) - Text: #3D2817 (Dark Brown) 
### Visual Elements - Vintage typography (Playfair Display font) - Leather-texture buttons - Aged paper backgrounds - Ornamental borders - Book-inspired icons - Nostalgic imagery 
### Condition Badges - **New**: Green badge - brand new books - **Like-New**: Blue badge - minimal wear - **Used**: Orange badge - visible wear but functional --- 
##         
Technical Workflows 
### Data Persistence - **localStorage**:  - User session (auth token) - Cart items - Wishlist - Notifications - Orders - Books inventory - User preferences - **Data Structure**: JSON format - **Keys**: - `user`: Current user object - `cart`: Array of cart items - `wishlist`: Array of book IDs - `orders`: Array of order objects - `notifications`: Array of notification objects - `books`: Array of book objects 
### State Management - **React State**: Component-level state - **Props Drilling**: Parent-to-child data flow - **Context**: (Can be implemented) Global state - **Event Handlers**: User interactions 
### Routing Structure 
``` 
/                         
/login                    
/browse                   
 → HomePage 
 → LoginPage 
 → BrowsePage 
/product/:id              
 → ProductPage 
/cart                     
/wishlist                 
/checkout                  
/orders                   
/profile                  
/buyback                   
/help                     
 → CartPage 
 → WishlistPage 
→ CheckoutPage 
 → OrdersPage 
 → ProfilePage 
→ BuybackPage 
 → HelpPage 
/seller/dashboard         
/seller/add-book          
/seller/bulk-upload        
/admin/dashboard          
/admin/settings            
``` 
 → SellerDashboard (Protected) 
 → Add book form 
→ Bulk upload 
 → AdminDashboard (Protected) 
→ Platform settings 
### Protected Route Logic 
```javascript 
if (route requires auth && !user) → redirect to /login 
if (route requires seller && user.role !== 'seller') → redirect to / 
if (route requires admin && user.role !== 'admin') → redirect to / 
``` --- 
##        
Order Status Synchronization 
### Real-time Updates Across Roles 
**Scenario**: Customer places order for 3 books from 2 different sellers 
1. **Order Created**: - Order #ORD-123 created - Contains books from Seller A and Seller B - Status: "Pending" 
2. **Notifications Sent**: - Customer: "Order placed successfully" - Seller A: "New order #ORD-123 (2 books)" - Seller B: "New order #ORD-123 (1 book)" - Admin: "New order #ORD-123" 
3. **Seller A Processes**: - Marks their portion as "Processing" - Customer sees partial update - Seller B still shows "Pending" for their items 
4. **Seller A Ships**: - Marks as "Shipped" - Customer notification: "Part of your order #ORD-123 has shipped" - Tracking number provided 
5. **Seller B Ships**: - Marks as "Shipped" - Customer notification: "Remaining items from order #ORD-123 shipped" - Full order status: "Shipped" 
6. **Deliveries**: - Both parts delivered - Status: "Delivered" - Customer notification: "Order #ORD-123 delivered successfully" 
### Status Override (Admin) - Admin can override any status at any time - Useful for: - Handling disputes - Fixing errors - Processing refunds - Cancelling fraudulent orders --- 
##      
Stock Management System 
### Stock Tracking - **Real-time Updates**: Stock decreases on order placement - **Stock Alerts**: Notifications when stock < 5 units - **Out of Stock**: Book hidden from search/browse (unless admin) - **Restocking**: Seller updates stock quantity 
### Stock Workflow Example 
1. Book has 10 units in stock 
2. Customer adds 3 to cart 
3. Checkout → Stock reserved (not yet deducted) 
4. Order placed → Stock deducted to 7 units 
5. Stock alert sent to seller 
6. Order cancelled → Stock restored to 10 units 
### Stock Validation - Cannot add more to cart than available stock - Cannot checkout if stock becomes 0 after adding to cart - Multi-user stock conflicts handled by first-come-first-served 
--- 
##      
Help & Support (`/help`) 
### Features - **FAQs**: Common questions and answers - **Contact Support**:  - Email: support@boipara.com - Phone: +91-XXXX-XXXX - Live chat (future feature) - **Order Issues**:  - Track order problems - Request refunds - Report missing items - **Seller Support**:  - Upload guidelines - Pricing help - Account issues - **Buyer's Guide**:  - How to order - Payment methods - Return policy - **Policies**: - Terms of service - Privacy policy - Refund/return policy - Shipping policy --- 
##       
Key Platform Metrics 
### For Admin Dashboard - Total Users: Customers + Sellers - Total Books Listed: Active inventory - Total Orders: All-time - Monthly Revenue: Current month sales - Pending Approvals: Books + Buybacks - Active Sellers: Currently selling - Low Stock Alerts: Books needing restock 
### For Seller Dashboard - Total Books Listed: Own inventory - Total Orders: Orders containing seller's books - Revenue: Lifetime earnings - Pending Orders: Orders to process - Low Stock Items: Own books needing restock - Average Rating: Seller rating - Response Time: Order processing speed 
### For Customer Profile - Total Orders: All-time purchases - Total Spent: Lifetime spending - Wishlist Items: Saved books - Saved Addresses: Delivery locations - Buyback Requests: Books sold back --- 
##       
Future Features (Mentioned) 
- Auction system for rare books - Enhanced buyback with price negotiation - Seller ratings and reviews - Book recommendations (AI-powered) - Advanced search with filters - Multi-language support (Bengali, Hindi, English) - Mobile app - Live chat support - Social media integration - Referral program - Loyalty points - Flash sales - Pre-order system for new releases --- 
##     
Quick Start Guide 
### For New Customers 
1. Visit homepage → Browse books 
2. Sign up / Login 
3. Add books to cart 
4. Proceed to checkout 
5. Enter delivery address 
6. Select payment method 
7. Place order 
8. Track order status 
9. Receive books 
10. Download invoice 
### For New Sellers 
1. Register as seller 
2. Complete store profile 
3. Add books (individual or bulk upload) 
4. Wait for orders 
5. Process and ship orders 
6. Update order status 
7. Track revenue 
8. Restock inventory 
9. Purchase buyback books to resell 
### For Admin 
1. Login as admin 
2. Monitor dashboard metrics 
3. Approve new books/sellers 
4. Review buyback requests 
5. Handle disputes 
6. Update platform settings 
7. View analytics 
8. Manage all orders --- 
##           
Important Notes 
### Current Implementation Status 
Fully Implemented: - Multi-role authentication and access control - Complete book browsing and search - Shopping cart and wishlist - Full checkout and order flow - Order processing by all roles 
- Seller dashboard with inventory management - Admin dashboard with platform control - Notification system with synchronization - Invoice generation - Stock management - Profile management - Remove/Restore book functionality - Location-based features - Responsive design with hamburger menu 
Mock/Placeholder: - Payment gateway (currently mock) - Email sending (simulated) - SMS notifications (simulated) - Actual courier API integration - PDF generation (UI only) - Advanced analytics charts 
### Data Storage - Currently using **localStorage** (client-side) - In production, should migrate to: - Backend API (Node.js/Express) - Database (MongoDB/PostgreSQL) - Authentication service (JWT, OAuth) - File storage (AWS S3, Cloudinary) - Payment gateway (Razorpay, Stripe) 
### Shipping Policy - **Free Shipping**: Orders ₹500 and above - **Standard Shipping**: ₹40 for orders below ₹500 - **Delivery Time**: 5-7 business days 
- **COD Available**: Yes (₹20 extra charge - future feature) --- 
##     
Learning Resources 
### Understanding the Code - **React Hooks**: useState, useEffect, useNavigate - **React Router**: Routing and navigation - **TypeScript**: Type safety and interfaces - **Tailwind CSS**: Utility-first styling - **Lucide Icons**: Icon library - **Sonner**: Toast notifications 
### Key Files to Explore - `/src/app/App.tsx` - Main app component and routing - `/src/app/components/Navbar.tsx` - Navigation bar - `/src/app/pages/HomePage.tsx` - Landing page - `/src/app/pages/BrowsePage.tsx` - Book browsing - `/src/app/pages/ProductPage.tsx` - Book details - `/src/app/pages/CheckoutPage.tsx` - Checkout flow - `/src/app/pages/OrdersPage.tsx` - Order management - `/src/app/pages/SellerDashboard.tsx` - Seller interface - `/src/app/pages/AdminDashboard.tsx` - Admin interface - `/src/app/types.ts` - TypeScript interfaces - `/src/app/data/mockData.ts` - Sample data --- 
##               
Contributing 
### Development Workflow 
1. Clone repository 
2. Install dependencies: `npm install` 
3. Run dev server: `npm run dev` 
4. Make changes 
5. Test thoroughly 
6. Commit with descriptive message 
7. Push to repository 
### Testing Checklist - [ ] All roles can login successfully - [ ] Books display correctly on browse page - [ ] Cart add/remove works properly - [ ] Checkout completes without errors - [ ] Orders appear in correct dashboards - [ ] Notifications are sent to all parties - [ ] Stock updates correctly - [ ] Removed books are hidden from customers - [ ] Invoice generation works - [ ] Mobile responsive design functions --- 
##    
Support & Contact 
**Platform**: BOI PARA - Books from College Street   
**Email**: support@boipara.com   
**Phone**: +91-XXXX-XXXX   
**Address**: College Street, Kolkata, West Bengal, India   
**Developer Contact**: [Your Details] 
--- 
##      
License 
This project is proprietary software for BOI PARA platform.   
All rights reserved © 2026 BOI PARA --- 
**Last Updated**: January 28, 2026   
**Version**: 1.0.0   
**Status**: Production Ready --- 
##                      
Acknowledgments - Inspired by the iconic College Street book market in Kolkata - Built for connecting traditional offline bookstores with digital customers - Dedicated to preserving the culture of book reading and collecting - Supporting local Kolkata book sellers and entrepreneurs --- 
**Happy Reading!                
** 