import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { HomePage } from './pages/HomePage';
import { BrowsePage } from './pages/BrowsePage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { LoginPage } from './pages/LoginPage';
import { SellerDashboard } from './pages/SellerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { BuybackPage } from './pages/BuybackPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProfilePage } from './pages/ProfilePage';
import { Help } from './pages/Help';
import { ProtectedRoute } from './components/ProtectedRoute';
import type { User, CartItem, Order, Notification, BuybackRequest, PendingBook, ReturnRequest } from './types';
import { mockBuybackRequests } from './data/mockBuybackRequests';
import { mockPendingBooks } from './data/mockData';
import { toast } from 'sonner';

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    // Load user from localStorage on initialization
    const saved = localStorage.getItem('boiParaCurrentUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Load cart from localStorage on initialization
    const saved = localStorage.getItem('boiParaCart');
    if (!saved) return [];
    
    try {
      const parsedCart = JSON.parse(saved);
      
      // Migrate old double-nested cart items to correct structure
      const migratedCart = parsedCart.map((item: any) => {
        // Check if item has double-nested book structure
        if (item.book && item.book.book && item.book.bookId) {
          console.log('Migrating double-nested cart item:', item);
          // Extract the actual book from the nested structure
          return {
            bookId: item.book.bookId,
            quantity: item.quantity || 1,
            book: item.book.book
          };
        }
        
        // Check if item is missing bookId at top level
        if (!item.bookId && item.book && item.book.id) {
          return {
            bookId: item.book.id,
            quantity: item.quantity || 1,
            book: item.book
          };
        }
        
        // Item is already in correct format
        return item;
      });
      
      // Filter out any invalid items
      const validCart = migratedCart.filter((item: any) => {
        const isValid = item.bookId && item.book && item.book.id && item.book.title && item.book.price !== undefined;
        if (!isValid) {
          console.warn('Removing invalid cart item during migration:', item);
        }
        return isValid;
      });
      
      // Deduplicate cart items - merge quantities for same bookId
      const deduplicatedCart = validCart.reduce((acc: CartItem[], item: CartItem) => {
        const existingIndex = acc.findIndex(i => i.bookId === item.bookId);
        if (existingIndex >= 0) {
          console.log(`Merging duplicate cart item: ${item.book.title}`);
          acc[existingIndex].quantity += item.quantity;
        } else {
          acc.push(item);
        }
        return acc;
      }, []);
      
      console.log('Cart migration complete. Items:', deduplicatedCart.length);
      
      // Save the migrated cart back to localStorage
      if (deduplicatedCart.length !== parsedCart.length || JSON.stringify(deduplicatedCart) !== JSON.stringify(parsedCart)) {
        localStorage.setItem('boiParaCart', JSON.stringify(deduplicatedCart));
      }
      
      return deduplicatedCart;
    } catch (e) {
      console.error('Error loading cart from localStorage:', e);
      return [];
    }
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    // Load orders from localStorage or use sample data
    const saved = localStorage.getItem('boiParaOrders');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Get current user to set correct userId for demo order
    const savedUser = localStorage.getItem('boiParaCurrentUser');
    const currentUserId = savedUser ? JSON.parse(savedUser).id : 'guest';
    
    // Create a sample delivered order for demo/testing
    const sampleDeliveredOrder: Order = {
      id: '#DEMO2024',
      userId: currentUserId,
      items: [
        {
          bookId: 'b1',
          quantity: 2,
          book: {
            id: 'b1',
            title: 'Advanced Engineering Mathematics',
            author: 'Erwin Kreyszig',
            price: 899,
            originalPrice: 1299,
            category: 'Engineering',
            condition: 'like-new',
            isbn: '978-8126554232',
            language: 'English',
            publisher: 'Wiley India',
            year: 2023,
            pages: 1264,
            description: 'Comprehensive engineering mathematics textbook covering calculus, differential equations, vector analysis, and more.',
            image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=500&fit=crop',
            sellerId: 's1',
            sellerName: 'Kumar Book Stall',
            seller: {
              id: 's1',
              name: 'Rajesh Kumar',
              storeName: 'Kumar Book Stall',
              yearsInBusiness: 35,
              rating: 4.8,
              totalBooks: 1250,
              location: 'College Street, Kolkata',
              description: 'Specializing in academic and competitive exam books since 1989'
            },
            stock: 5,
            featured: true,
            tags: ['Mathematics', 'Engineering', 'Textbook']
          }
        },
        {
          bookId: 'b2',
          quantity: 1,
          book: {
            id: 'b2',
            title: 'Organic Chemistry',
            author: 'Morrison and Boyd',
            price: 650,
            originalPrice: 950,
            category: 'Academic',
            condition: 'used',
            isbn: '978-0136436690',
            language: 'English',
            publisher: 'Pearson',
            year: 2022,
            pages: 1283,
            description: 'Classic organic chemistry textbook with comprehensive coverage of reactions and mechanisms.',
            image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=500&fit=crop',
            sellerId: 's2',
            sellerName: 'Das Brothers Books',
            seller: {
              id: 's2',
              name: 'Anil Das',
              storeName: 'Das Brothers Books',
              yearsInBusiness: 42,
              rating: 4.9,
              totalBooks: 2100,
              location: 'College Street, Kolkata',
              description: 'Family-run bookstore offering rare and vintage books'
            },
            stock: 3,
            featured: false,
            tags: ['Chemistry', 'Science', 'Academic']
          }
        },
        {
          bookId: 'b3',
          quantity: 1,
          book: {
            id: 'b3',
            title: 'The Complete Guide to UPSC Civil Services',
            author: 'Arihant Experts',
            price: 450,
            originalPrice: 599,
            category: 'Competitive Exams',
            condition: 'new',
            isbn: '978-9325963450',
            language: 'English',
            publisher: 'Arihant Publications',
            year: 2024,
            pages: 856,
            description: 'Comprehensive guide for UPSC preparation with previous year papers and practice questions.',
            image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=500&fit=crop',
            sellerId: 's1',
            sellerName: 'Kumar Book Stall',
            seller: {
              id: 's1',
              name: 'Rajesh Kumar',
              storeName: 'Kumar Book Stall',
              yearsInBusiness: 35,
              rating: 4.8,
              totalBooks: 1250,
              location: 'College Street, Kolkata',
              description: 'Specializing in academic and competitive exam books since 1989'
            },
            stock: 12,
            featured: true,
            tags: ['UPSC', 'Civil Services', 'Competitive Exams']
          }
        }
      ],
      total: 2898,
      status: 'delivered',
      date: '15 Dec 2024',
      shippingAddress: '42, Shakespeare Sarani, Kolkata - 700017, West Bengal',
      customerName: 'Amit Chatterjee',
      customerEmail: 'amit.chatterjee@email.com',
      customerPhone: '+91 98765 43210',
      paymentMethod: 'Cash on Delivery',
      trackingNumber: 'BOI2024120001'
    };
    
    return [sampleDeliveredOrder];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    // Load wishlist from localStorage on initialization
    const saved = localStorage.getItem('boiParaWishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Removed books state - Books temporarily removed by admin
  const [removedBooks, setRemovedBooks] = useState<string[]>(() => {
    const saved = localStorage.getItem('boiParaRemovedBooks');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Notifications state
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('boiParaNotifications');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Sample notifications for demo
    return [
      {
        id: '1',
        type: 'order',
        title: 'Order Delivered',
        message: 'Your order #DEMO2024 has been successfully delivered!',
        time: '2 hours ago',
        read: false,
        link: '/orders',
        orderId: '#DEMO2024'
      },
      {
        id: '2',
        type: 'promotion',
        title: 'New Arrivals',
        message: '50+ new academic books added this week. Check them out!',
        time: '5 hours ago',
        read: false,
        link: '/browse'
      },
      {
        id: '3',
        type: 'wishlist',
        title: 'Price Drop Alert',
        message: 'A book in your wishlist is now 30% off!',
        time: '1 day ago',
        read: true,
        link: '/wishlist'
      }
    ];
  });

  // Approved Buyback Books state - Books accepted by admin available for sellers to purchase
  const [approvedBuybackBooks, setApprovedBuybackBooks] = useState<BuybackRequest[]>(() => {
    const saved = localStorage.getItem('boiParaApprovedBuybacks');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Sample approved buyback books for demo
    return [];
  });

  // Buyback Requests state - Pending requests waiting for admin approval
  const [buybackRequests, setBuybackRequests] = useState<BuybackRequest[]>(() => {
    const saved = localStorage.getItem('boiParaBuybackRequests');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Sample buyback requests for demo
    return mockBuybackRequests;
  });

  // Pending Books state - New book submissions from sellers waiting for admin approval
  const [pendingBooks, setPendingBooks] = useState<PendingBook[]>(() => {
    const saved = localStorage.getItem('boiParaPendingBooks');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Sample pending books for demo
    return mockPendingBooks;
  });

  // Return Requests state - Customer return requests waiting for admin approval
  const [returnRequests, setReturnRequests] = useState<ReturnRequest[]>(() => {
    const saved = localStorage.getItem('boiParaReturnRequests');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // No sample return requests for demo
    return [];
  });

  // Save notifications to localStorage
  useEffect(() => {
    localStorage.setItem('boiParaNotifications', JSON.stringify(notifications));
  }, [notifications]);

  // Save approved buyback books to localStorage
  useEffect(() => {
    localStorage.setItem('boiParaApprovedBuybacks', JSON.stringify(approvedBuybackBooks));
  }, [approvedBuybackBooks]);

  // Save buyback requests to localStorage
  useEffect(() => {
    localStorage.setItem('boiParaBuybackRequests', JSON.stringify(buybackRequests));
  }, [buybackRequests]);

  // Save pending books to localStorage
  useEffect(() => {
    localStorage.setItem('boiParaPendingBooks', JSON.stringify(pendingBooks));
  }, [pendingBooks]);

  // Save return requests to localStorage
  useEffect(() => {
    localStorage.setItem('boiParaReturnRequests', JSON.stringify(returnRequests));
  }, [returnRequests]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('boiParaCart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('boiParaWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Save removed books to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('boiParaRemovedBooks', JSON.stringify(removedBooks));
  }, [removedBooks]);

  // Buyback Orders state - Orders placed by sellers for buyback books
  const [buybackOrders, setBuybackOrders] = useState<{ [sellerId: string]: Order[] }>(() => {
    const saved = localStorage.getItem('boiParaBuybackOrders');
    return saved ? JSON.parse(saved) : {};
  });

  // Save buyback orders to localStorage
  useEffect(() => {
    localStorage.setItem('boiParaBuybackOrders', JSON.stringify(buybackOrders));
  }, [buybackOrders]);

  // Notification handlers
  const handleMarkNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };
  
  // Seller orders state - orders organized by seller ID
  const [sellerOrders, setSellerOrders] = useState<{ [sellerId: string]: Order[] }>(() => {
    // Load seller orders from localStorage on initialization
    const saved = localStorage.getItem('boiParaSellerOrders');
    return saved ? JSON.parse(saved) : {};
  });

  // Save seller orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('boiParaSellerOrders', JSON.stringify(sellerOrders));
  }, [sellerOrders]);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('boiParaOrders', JSON.stringify(orders));
  }, [orders]);

  // Watch for order status changes and create notifications
  useEffect(() => {
    const previousOrdersStr = localStorage.getItem('previousOrders');
    const previousOrders: Order[] = previousOrdersStr ? JSON.parse(previousOrdersStr) : [];
    
    // Check for status changes
    orders.forEach(order => {
      const previousOrder = previousOrders.find(po => po.id === order.id);
      
      // If status changed, create notification
      if (previousOrder && previousOrder.status !== order.status && order.userId === user?.id) {
        let notificationTitle = '';
        let notificationMessage = '';
        
        switch (order.status) {
          case 'processing':
            notificationTitle = 'Order Confirmed';
            notificationMessage = `Your order ${order.id} is being processed.`;
            break;
          case 'shipped':
            notificationTitle = 'Order Shipped';
            notificationMessage = `Your order ${order.id} has been shipped and is on its way!`;
            break;
          case 'delivered':
            notificationTitle = 'Order Delivered';
            notificationMessage = `Your order ${order.id} has been successfully delivered!`;
            break;
          case 'cancelled':
            notificationTitle = 'Order Cancelled';
            notificationMessage = `Your order ${order.id} has been cancelled.`;
            break;
        }
        
        if (notificationTitle) {
          const statusNotification: Notification = {
            id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
            type: 'order',
            title: notificationTitle,
            message: notificationMessage,
            time: 'Just now',
            read: false,
            link: '/orders',
            orderId: order.id
          };
          
          // Only add if not already added (check by comparing last notification)
          setNotifications(prev => {
            if (prev.length > 0 && prev[0].orderId === order.id && prev[0].title === notificationTitle) {
              return prev; // Don't duplicate
            }
            return [statusNotification, ...prev];
          });
        }
      }
    });
    
    // Save current orders as previous for next comparison
    localStorage.setItem('previousOrders', JSON.stringify(orders));
  }, [orders, user]);

  const handleLogin = (user: User) => {
    setUser(user);
    // Persist to localStorage
    localStorage.setItem('boiParaCurrentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setUser(null);
    // Remove from localStorage
    localStorage.removeItem('boiParaCurrentUser');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    // Persist to localStorage
    localStorage.setItem('boiParaCurrentUser', JSON.stringify(updatedUser));
  };

  const handleLocationChange = (newLocation: string) => {
    // Update user location if logged in
    if (user) {
      const updatedUser = { ...user, location: newLocation };
      setUser(updatedUser);
      localStorage.setItem('boiParaCurrentUser', JSON.stringify(updatedUser));
    }
    // Also save location to localStorage for guest users
    localStorage.setItem('userLocation', newLocation);
  };

  const handleAddToCart = (item: CartItem) => {
    // Validate that item has required fields
    if (!item.book) {
      console.error('ERROR: Item is missing book object!', item);
      alert('❌ Error adding to cart: Book data is missing');
      return;
    }
    
    if (!item.book.title || !item.book.price) {
      console.error('ERROR: Book is missing required fields!', item.book);
      alert('❌ Error adding to cart: Book data is incomplete');
      return;
    }
    
    const existingItem = cart.find(i => i.bookId === item.bookId);
    
    if (existingItem) {
      setCart(cart.map(i => 
        i.bookId === item.bookId 
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
      ));
      alert('✅ Quantity updated in cart!');
    } else {
      setCart([...cart, item]);
      alert('✅ Book added to cart!');
    }
  };

  const handleToggleWishlist = (bookId: string) => {
    if (wishlist.includes(bookId)) {
      setWishlist(wishlist.filter(id => id !== bookId));
      alert('💔 Removed from wishlist');
    } else {
      setWishlist([...wishlist, bookId]);
      alert('❤️ Added to wishlist!');
    }
  };

  const handleUpdateQuantity = (bookId: string, quantity: number) => {
    setCart(cart.map(item =>
      item.bookId === bookId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (bookId: string) => {
    setCart(cart.filter(item => item.bookId !== bookId));
  };

  // Stock Management Helper Functions
  const updateBookStock = (bookId: string, quantityChange: number) => {
    // Load all books from localStorage
    const savedBooks = localStorage.getItem('sellerBooks');
    if (!savedBooks) return;
    
    try {
      const allBooks = JSON.parse(savedBooks);
      const updatedBooks = allBooks.map((book: any) => {
        if (book.id === bookId) {
          const newStock = Math.max(0, book.stock + quantityChange);
          console.log(`📦 Stock Update: ${book.title} - Old Stock: ${book.stock}, Change: ${quantityChange}, New Stock: ${newStock}`);
          return { ...book, stock: newStock };
        }
        return book;
      });
      
      // Save updated books back to localStorage
      localStorage.setItem('sellerBooks', JSON.stringify(updatedBooks));
      
      // Trigger a storage event to notify other components
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error('Error updating book stock:', error);
    }
  };

  const validateStockAvailability = (items: CartItem[]): { valid: boolean; errors: string[] } => {
    const savedBooks = localStorage.getItem('sellerBooks');
    if (!savedBooks) return { valid: true, errors: [] };
    
    try {
      const allBooks = JSON.parse(savedBooks);
      const errors: string[] = [];
      
      items.forEach(item => {
        const book = allBooks.find((b: any) => b.id === item.bookId);
        if (book) {
          if (book.stock < item.quantity) {
            errors.push(`${book.title}: Only ${book.stock} available, you requested ${item.quantity}`);
          }
        }
      });
      
      return { valid: errors.length === 0, errors };
    } catch (error) {
      console.error('Error validating stock:', error);
      return { valid: true, errors: [] };
    }
  };

  const handleCheckout = () => {
    // Check for Buy Now item in localStorage
    let checkoutItems: CartItem[] = cart;
    const buyNowItemStr = localStorage.getItem('buyNowItem');
    
    if (buyNowItemStr) {
      try {
        const buyNowBook = JSON.parse(buyNowItemStr);
        // Create a cart item from the Buy Now book with quantity
        checkoutItems = [{ 
          bookId: buyNowBook.id, 
          book: buyNowBook, 
          quantity: buyNowBook.quantity || 1 
        }];
      } catch (e) {
        console.error('Error parsing buyNowItem:', e);
      }
    }
    
    // Validate stock availability before checkout
    const stockValidation = validateStockAvailability(checkoutItems);
    if (!stockValidation.valid) {
      const errorMessage = stockValidation.errors.join('\n');
      alert(`❌ Insufficient Stock:\n\n${errorMessage}`);
      toast.error('Some items in your cart are out of stock');
      return; // Stop checkout
    }
    
    const subtotal = checkoutItems.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
    const shipping = 0; // Free shipping
    const total = subtotal + shipping;
    
    // Group checkout items by seller
    const itemsBySeller: { [sellerId: string]: CartItem[] } = {};
    checkoutItems.forEach(item => {
      const sellerId = item.book.sellerId || 'unknown';
      if (!itemsBySeller[sellerId]) {
        itemsBySeller[sellerId] = [];
      }
      itemsBySeller[sellerId].push(item);
    });
    
    // Generate a single order ID for the entire customer order
    const customerOrderId = `ORD-${Date.now()}${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    
    // ✅ REDUCE STOCK FOR ALL ITEMS IN ORDER
    checkoutItems.forEach(item => {
      updateBookStock(item.bookId, -item.quantity); // Negative to reduce stock
    });
    
    // Create orders for each seller
    const newSellerOrders: { [sellerId: string]: Order[] } = { ...sellerOrders };
    Object.keys(itemsBySeller).forEach(sellerId => {
      const sellerItems = itemsBySeller[sellerId];
      const sellerSubtotal = sellerItems.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
      const sellerShipping = 40; // Standard shipping per seller
      const sellerTotal = sellerSubtotal + sellerShipping;
      
      const newOrder: Order = {
        id: customerOrderId, // Use the same ID as customer order
        userId: user?.id || 'guest',
        items: sellerItems,
        total: sellerTotal,
        subtotal: sellerSubtotal,
        shipping: sellerShipping,
        status: 'new', // Start with 'new' status for seller to accept
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        shippingAddress: user?.location || '123, Park Street, Kolkata - 700016, West Bengal',
        customerName: user?.name || 'Guest User',
        customerEmail: user?.email || 'guest@example.com',
        customerPhone: user?.phone || '+91 98765 43210',
        paymentMethod: 'UPI',
      };
      
      if (!newSellerOrders[sellerId]) {
        newSellerOrders[sellerId] = [];
      }
      newSellerOrders[sellerId] = [newOrder, ...newSellerOrders[sellerId]];
    });
    
    console.log('Checkout - Created seller orders:', newSellerOrders);
    setSellerOrders(newSellerOrders);
    
    // Create user order for tracking - use the same ID
    const newOrder: Order = {
      id: customerOrderId, // Use the same ID as seller orders
      userId: user?.id || 'guest',
      items: checkoutItems,
      total,
      subtotal,
      shipping,
      status: 'new', // Use 'new' instead of 'processing' to match seller orders
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: '2-digit', day: '2-digit' }).split('/').reverse().join('-'),
      shippingAddress: user?.location || '123, Park Street, Kolkata - 700016, West Bengal',
      customerName: user?.name || 'Guest User',
      customerEmail: user?.email || 'guest@example.com',
      customerPhone: user?.phone || '+91 98765 43210',
      paymentMethod: 'UPI',
    };
    
    setOrders([newOrder, ...orders]);
    
    // Create notification for order placement
    const orderNotification: Notification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      type: 'order',
      title: 'Order Placed Successfully',
      message: `Your order ${newOrder.id} has been placed! Total: ₹${total}`,
      time: 'Just now',
      read: false,
      link: '/orders',
      orderId: newOrder.id
    };
    setNotifications(prev => [orderNotification, ...prev]);
    
    // Clear cart if it was a regular checkout
    if (!buyNowItemStr) {
      setCart([]);
    }
    
    // Clear buyNowItem from localStorage if it was a Buy Now checkout
    if (buyNowItemStr) {
      localStorage.removeItem('buyNowItem');
    }
    
    toast.success('✅ Order placed successfully! Stock updated.');
  };

  const handleCancelOrder = (orderId: string) => {
    const cancelledOrder = orders.find(order => order.id === orderId);
    
    // ✅ RESTORE STOCK FOR ALL ITEMS IN CANCELLED ORDER
    if (cancelledOrder) {
      cancelledOrder.items.forEach(item => {
        updateBookStock(item.bookId, item.quantity); // Positive to add stock back
      });
    }
    
    setOrders(orders.map(order => 
      order.id === orderId
        ? { ...order, status: 'cancelled' as const }
        : order
    ));
    
    // Also cancel in seller orders
    const newSellerOrders = { ...sellerOrders };
    Object.keys(newSellerOrders).forEach(sellerId => {
      newSellerOrders[sellerId] = newSellerOrders[sellerId].map(order =>
        order.id === orderId ? { ...order, status: 'cancelled' as const } : order
      );
    });
    setSellerOrders(newSellerOrders);
    
    // Create notification for order cancellation
    if (cancelledOrder) {
      const cancelNotification: Notification = {
        id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        type: 'order',
        title: 'Order Cancelled',
        message: `Your order ${orderId} has been cancelled successfully. Stock has been restored.`,
        time: 'Just now',
        read: false,
        link: '/orders',
        orderId: orderId
      };
      setNotifications(prev => [cancelNotification, ...prev]);
      toast.success('✅ Order cancelled! Stock has been restored.');
    }
  };
  
  const handleUpdateSellerOrderStatus = (orderId: string, newStatus: string) => {
    // If seller rejects order, restore stock
    if (newStatus === 'rejected' || newStatus === 'cancelled') {
      // Find the order to restore stock
      const orderToRestore = Object.values(sellerOrders)
        .flat()
        .find(order => order.id === orderId);
      
      if (orderToRestore) {
        orderToRestore.items.forEach(item => {
          updateBookStock(item.bookId, item.quantity); // Restore stock
        });
        console.log(`📦 Stock restored for ${newStatus} order: ${orderId}`);
      }
    }
    
    const newSellerOrders = { ...sellerOrders };
    Object.keys(newSellerOrders).forEach(sellerId => {
      newSellerOrders[sellerId] = newSellerOrders[sellerId].map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );
    });
    setSellerOrders(newSellerOrders);
    
    // Also update customer orders
    setOrders(prevOrders => 
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // Handle admin updating order status (for AdminDashboard)
  const handleAdminUpdateOrderStatus = (orderId: string, newStatus: string) => {
    // If admin cancels/rejects order, restore stock
    if (newStatus === 'rejected' || newStatus === 'cancelled') {
      const orderToRestore = orders.find(order => order.id === orderId);
      
      if (orderToRestore) {
        orderToRestore.items.forEach(item => {
          updateBookStock(item.bookId, item.quantity); // Restore stock
        });
        console.log(`📦 [ADMIN] Stock restored for ${newStatus} order: ${orderId}`);
        toast.success(`✅ Order ${newStatus}! Stock has been restored.`);
      }
    }
    
    // Update customer orders
    setOrders(prevOrders => 
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    
    // Also update seller orders to keep them in sync
    const newSellerOrders = { ...sellerOrders };
    Object.keys(newSellerOrders).forEach(sellerId => {
      newSellerOrders[sellerId] = newSellerOrders[sellerId].map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );
    });
    setSellerOrders(newSellerOrders);
    
    console.log(`📦 [ADMIN] Order ${orderId} status updated to: ${newStatus}`);
  };

  // Handle seller purchasing approved buyback books
  const handlePurchaseBuybackBook = (buybackId: string, quantity: number) => {
    setApprovedBuybackBooks(prevBooks => 
      prevBooks.map(book => {
        if (book.id === buybackId) {
          const newStock = (book.stock || 0) - quantity;
          if (newStock <= 0) {
            return { ...book, stock: 0, status: 'sold' as const };
          }
          return { ...book, stock: newStock };
        }
        return book;
      })
    );
  };

  // Handle admin approving buyback requests
  const handleApproveBuyback = (buybackId: string, sellingPrice: number, priceChangeReason?: string) => {
    // Find the request
    const request = buybackRequests.find(r => r.id === buybackId);
    if (!request) return;

    // Update the request status
    setBuybackRequests(prev => 
      prev.map(r => r.id === buybackId ? { ...r, status: 'approved' as const, priceChangeReason } : r)
    );

    // Add to approved buyback books for sellers to purchase
    setApprovedBuybackBooks(prev => [
      ...prev,
      {
        ...request,
        status: 'approved',
        sellingPrice,
        priceChangeReason,
        stock: 1,
      }
    ]);

    toast.success(`✅ Buyback approved! Book added to seller inventory at ₹${sellingPrice}`);
  };

  // Handle admin rejecting buyback requests
  const handleRejectBuyback = (buybackId: string) => {
    // Update the request status to rejected
    setBuybackRequests(prev => 
      prev.map(r => r.id === buybackId ? { ...r, status: 'rejected' as const } : r)
    );
    
    // Remove from approved buyback books if it was previously approved
    setApprovedBuybackBooks(prev => 
      prev.filter(book => book.id !== buybackId)
    );
    
    toast.info('ℹ️ Buyback request rejected');
  };

  // Handle seller placing buyback order
  const handlePlaceBuybackOrder = (orderData: any) => {
    const sellerId = user?.id || 'guest';
    const newBuybackOrders = { ...buybackOrders };
    
    if (!newBuybackOrders[sellerId]) {
      newBuybackOrders[sellerId] = [];
    }
    
    newBuybackOrders[sellerId] = [orderData, ...newBuybackOrders[sellerId]];
    setBuybackOrders(newBuybackOrders);
    
    console.log('Buyback order placed:', orderData);
  };

  // Handle cancelling buyback order
  const handleCancelBuybackOrder = (orderId: string) => {
    const sellerId = user?.id || 'guest';
    const newBuybackOrders = { ...buybackOrders };
    
    if (newBuybackOrders[sellerId]) {
      newBuybackOrders[sellerId] = newBuybackOrders[sellerId].map(order =>
        order.id === orderId ? { ...order, status: 'cancelled' } : order
      );
      setBuybackOrders(newBuybackOrders);
    }
  };

  // Handle customer return request submission
  const handleRequestReturn = (returnRequest: ReturnRequest) => {
    setReturnRequests(prev => [returnRequest, ...prev]);
    
    // Create notification for customer
    const returnNotification: Notification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      type: 'system',
      title: 'Return Request Submitted',
      message: `Your return request for order ${returnRequest.orderId} has been submitted for admin review.`,
      time: 'Just now',
      read: false,
      link: '/orders'
    };
    setNotifications(prev => [returnNotification, ...prev]);
    
    console.log('Return request submitted:', returnRequest);
  };

  // Handle admin approving return
  const handleApproveReturn = (returnId: string, adminNotes?: string) => {
    setReturnRequests(prev => 
      prev.map(r => r.id === returnId ? {
        ...r,
        status: 'approved-by-admin' as const,
        adminApprovedDate: new Date().toLocaleDateString('en-IN'),
        adminNotes
      } : r)
    );
    
    toast.success('✅ Return request approved! Seller has been notified.');
  };

  // Handle admin rejecting return
  const handleRejectReturn = (returnId: string, adminNotes?: string) => {
    setReturnRequests(prev => 
      prev.map(r => r.id === returnId ? {
        ...r,
        status: 'rejected-by-admin' as const,
        adminRejectedDate: new Date().toLocaleDateString('en-IN'),
        adminNotes
      } : r)
    );
    
    toast.info('ℹ️ Return request rejected. Customer has been notified.');
  };

  // Handle seller processing return
  const handleSellerProcessReturn = (returnId: string, refundAmount: number, sellerNotes?: string) => {
    setReturnRequests(prev => 
      prev.map(r => r.id === returnId ? {
        ...r,
        status: 'refund-issued' as const,
        sellerProcessedDate: new Date().toLocaleDateString('en-IN'),
        refundAmount,
        sellerNotes
      } : r)
    );
    
    toast.success('✅ Return processed successfully! Refund has been issued.');
  };

  // Handle completing return
  const handleCompleteReturn = (returnId: string) => {
    setReturnRequests(prev => 
      prev.map(r => r.id === returnId ? {
        ...r,
        status: 'completed' as const,
        completedDate: new Date().toLocaleDateString('en-IN')
      } : r)
    );
    
    toast.success('✅ Return completed!');
  };

  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <Routes>
        <Route 
          path="/" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'guest']}>
              <HomePage
                user={user}
                cart={cart}
                wishlist={wishlist}
                removedBooks={removedBooks}
                notifications={notifications}
                onLogout={handleLogout}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
                onLocationChange={handleLocationChange}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/browse" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'guest']}>
              <BrowsePage
                user={user}
                cart={cart}
                wishlist={wishlist}
                notifications={notifications}
                onLogout={handleLogout}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/product/:id" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'guest', 'admin']}>
              <ProductPage
                user={user}
                cart={cart}
                wishlist={wishlist}
                notifications={notifications}
                onLogout={handleLogout}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/cart" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'guest']}>
              <CartPage
                user={user}
                cart={cart}
                notifications={notifications}
                onLogout={handleLogout}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onCheckout={handleCheckout}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer']}>
              <CheckoutPage
                user={user}
                cart={cart}
                notifications={notifications}
                onLogout={handleLogout}
                onCheckout={handleCheckout}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/wishlist" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'guest']}>
              <WishlistPage
                user={user}
                cart={cart}
                wishlist={wishlist}
                notifications={notifications}
                onLogout={handleLogout}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/login" 
          element={<LoginPage onLogin={handleLogin} />} 
        />
        <Route 
          path="/seller/dashboard" 
          element={
            <ProtectedRoute user={user} allowedRoles={['seller']}>
              <SellerDashboard
                user={user}
                cart={cart}
                orders={sellerOrders[user?.id || ''] || []}
                approvedBuybackBooks={approvedBuybackBooks.filter(book => book.status === 'approved' && (book.stock || 0) > 0)}
                buybackOrders={buybackOrders[user?.id || ''] || []}
                returnRequests={returnRequests.filter(r => {
                  // Filter return requests for this seller's orders
                  const order = orders.find(o => o.id === r.orderId);
                  return order && order.items.some(item => item.book.sellerId === user?.id);
                })}
                onUpdateOrderStatus={handleUpdateSellerOrderStatus}
                onPurchaseBuybackBook={handlePurchaseBuybackBook}
                onPlaceBuybackOrder={handlePlaceBuybackOrder}
                onCancelBuybackOrder={handleCancelBuybackOrder}
                onSellerProcessReturn={handleSellerProcessReturn}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute user={user} allowedRoles={['admin']}>
              <AdminDashboard
                user={user}
                cart={cart}
                wishlist={wishlist}
                buybackRequests={buybackRequests}
                orders={orders}
                buybackOrders={buybackOrders}
                pendingBooks={pendingBooks}
                returnRequests={returnRequests}
                onLogout={handleLogout}
                onApproveBuyback={handleApproveBuyback}
                onRejectBuyback={handleRejectBuyback}
                onUpdateOrderStatus={handleAdminUpdateOrderStatus}
                onApproveReturn={handleApproveReturn}
                onRejectReturn={handleRejectReturn}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/buyback" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer']}>
              <BuybackPage
                user={user}
                cart={cart}
                onLogout={handleLogout}
                onSubmitBuyback={(request) => {
                  setBuybackRequests(prev => [request, ...prev]);
                  
                  // Create notification for buyback submission
                  const buybackNotification: Notification = {
                    id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                    type: 'promotion',
                    title: 'Buyback Request Submitted',
                    message: `Your buyback request for "${request.bookTitle}" has been submitted for review.`,
                    time: 'Just now',
                    read: false,
                    link: '/buyback'
                  };
                  setNotifications(prev => [buybackNotification, ...prev]);
                  
                  toast.success('✅ Buyback request submitted successfully!');
                }}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/orders" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer']}>
              <OrdersPage
                user={user}
                cart={cart}
                orders={orders}
                notifications={notifications}
                onLogout={handleLogout}
                onCancelOrder={handleCancelOrder}
                onMarkNotificationRead={handleMarkNotificationRead}
                onDeleteNotification={handleDeleteNotification}
                onMarkAllRead={handleMarkAllRead}
                onRequestReturn={handleRequestReturn}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'seller', 'admin']}>
              <ProfilePage
                user={user}
                cart={cart}
                onLogout={handleLogout}
                onUpdateUser={handleUpdateUser}
                onLocationChange={handleLocationChange}
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/help" 
          element={
            <ProtectedRoute user={user} allowedRoles={['customer', 'seller', 'admin', 'guest']}>
              <Help
                user={user}
              />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}