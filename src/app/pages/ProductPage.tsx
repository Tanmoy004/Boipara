import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Star, ShoppingBag, Heart, Share2, Truck, ArrowLeft, MapPin, Award, Clock, CheckCircle, Edit, Trash2, Package, Shield, Save, BookOpen } from 'lucide-react';
import type { User, CartItem, Notification } from '../types';
import { mockBooks } from '../data/mockData';
import { toast } from 'sonner';

interface ProductPageProps {
  user: User | null;
  cart: CartItem[];
  wishlist: string[];
  notifications: Notification[];
  onLogout: () => void;
  onAddToCart: (item: CartItem) => void;
  onToggleWishlist: (bookId: string) => void;
  onMarkNotificationRead: (id: string) => void;
  onDeleteNotification: (id: string) => void;
  onMarkAllRead: () => void;
}

export function ProductPage({ user, cart, wishlist, notifications, onLogout, onAddToCart, onToggleWishlist, onMarkNotificationRead, onDeleteNotification, onMarkAllRead }: ProductPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Check if user is admin or seller
  const isAdmin = user?.role === 'admin';
  const isSeller = user?.role === 'seller';
  const isAdminOrSeller = isAdmin || isSeller;

  // Load seller-added books from localStorage
  const getSellerBooks = () => {
    const saved = localStorage.getItem('sellerBooks');
    if (saved) {
      try {
        const books = JSON.parse(saved);
        return books;
      } catch (error) {
        console.error('Error loading seller books:', error);
        return [];
      }
    }
    return [];
  };

  // Combine mock books with seller-added books
  const allBooks = [...mockBooks, ...getSellerBooks()];
  
  const foundBook = allBooks.find(b => b.id === id);
  
  if (!foundBook) {
    return (
      <div className="min-h-screen bg-[#F5E6D3]">
        <Navbar user={user} cart={cart} wishlist={wishlist} notifications={notifications} onLogout={onLogout} onMarkNotificationRead={onMarkNotificationRead} onDeleteNotification={onDeleteNotification} onMarkAllRead={onMarkAllRead} />
        <div className="max-w-[1920px] mx-auto px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl font-bold text-[#2C1810] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Book Not Found</h1>
          <p className="text-[#8B6F47] mb-4">Could not find book with ID: {id}</p>
          <Link to="/browse" className="text-[#8B6F47] hover:text-[#D4AF37] font-semibold transition-colors">
            ← Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  // Add fallback values for all required properties
  const book = {
    ...foundBook,
    rating: foundBook.rating || 4.5,
    reviewCount: foundBook.reviewCount || 0,
    deliveryDays: foundBook.deliveryDays || 5,
    discount: foundBook.discount || Math.round(((foundBook.mrp - foundBook.price) / foundBook.mrp) * 100),
  };

  // If admin/seller, show edit form interface
  if (isAdminOrSeller) {
    return <AdminEditView book={book} user={user} cart={cart} wishlist={wishlist} notifications={notifications} onLogout={onLogout} onMarkNotificationRead={onMarkNotificationRead} onDeleteNotification={onDeleteNotification} onMarkAllRead={onMarkAllRead} navigate={navigate} isAdmin={isAdmin} />;
  }

  // Otherwise show customer view
  return <CustomerView book={book} user={user} cart={cart} wishlist={wishlist} notifications={notifications} onLogout={onLogout} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} onMarkNotificationRead={onMarkNotificationRead} onDeleteNotification={onDeleteNotification} onMarkAllRead={onMarkAllRead} navigate={navigate} />;
}

// Admin/Seller Edit Form View
function AdminEditView({ book, user, cart, wishlist, notifications, onLogout, onMarkNotificationRead, onDeleteNotification, onMarkAllRead, navigate, isAdmin }: any) {
  const [formData, setFormData] = useState({
    isbn: book.isbn || '',
    title: book.title || '',
    author: book.author || '',
    category: book.category || 'Academic',
    description: book.description || '',
    price: book.price || 0,
    mrp: book.mrp || book.price || 0,
    stock: book.stock || 0,
    condition: book.condition || 'new',
    language: book.language || 'English',
    edition: book.edition || '',
    publisher: book.publisher || '',
    deliveryDays: book.deliveryDays || 5,
    sellerName: book.sellerName || '',
  });

  const [bookImage, setBookImage] = useState<string | null>(null);

  useEffect(() => {
    // Set initial book image
    const bookImages = book.images || (book.image ? [book.image] : []);
    if (bookImages.length > 0) {
      setBookImage(bookImages[0]);
    }
  }, [book]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'mrp' || name === 'stock' || name === 'deliveryDays' 
        ? Number(value) 
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.price > formData.mrp) {
      toast.error('Selling Price cannot be greater than MRP');
      return;
    }

    // Update book in localStorage
    const savedBooks = localStorage.getItem('sellerBooks');
    if (!savedBooks) {
      toast.error('No books found in storage');
      return;
    }

    const allStoredBooks = JSON.parse(savedBooks);
    const updatedBooks = allStoredBooks.map((b: any) => 
      b.id === book.id 
        ? {
            ...b,
            ...formData,
            image: bookImage || b.image,
            images: bookImage ? [bookImage] : b.images,
            discount: Math.round(((formData.mrp - formData.price) / formData.mrp) * 100),
          }
        : b
    );

    localStorage.setItem('sellerBooks', JSON.stringify(updatedBooks));
    toast.success('Book updated successfully!');
    
    // Navigate back to admin dashboard
    if (isAdmin) {
      navigate('/admin/dashboard');
    } else {
      navigate('/seller/dashboard');
    }
  };

  const handleDelete = () => {
    if (!confirm(`Are you sure you want to delete "${book.title}"? This action cannot be undone.`)) {
      return;
    }

    const savedBooks = localStorage.getItem('sellerBooks');
    if (!savedBooks) {
      toast.error('No books found in storage');
      return;
    }

    const allStoredBooks = JSON.parse(savedBooks);
    const updatedBooks = allStoredBooks.filter((b: any) => b.id !== book.id);
    localStorage.setItem('sellerBooks', JSON.stringify(updatedBooks));
    toast.success('Book deleted successfully!');

    // Navigate back to admin dashboard
    if (isAdmin) {
      navigate('/admin/dashboard');
    } else {
      navigate('/seller/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      <Navbar user={user} cart={cart} wishlist={wishlist} notifications={notifications} onLogout={onLogout} onMarkNotificationRead={onMarkNotificationRead} onDeleteNotification={onDeleteNotification} onMarkAllRead={onMarkAllRead} />

      {/* Admin Banner */}
      <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-[#2C1810] py-3 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="size-5" />
            <span className="font-bold text-sm">Editing as {isAdmin ? 'Admin' : 'Seller'}</span>
          </div>
          <Link 
            to={isAdmin ? '/admin/dashboard' : '/seller/dashboard'}
            className="text-xs font-semibold hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="size-3" />
            Return to Dashboard
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="bg-[#3D2817] rounded-lg p-6 border-2 border-[#8B6F47] shadow-xl">
          <div className="mb-6 p-4 bg-blue-900/30 border-2 border-blue-500 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Edit className="size-6 text-blue-400" />
              <div>
                <p className="font-bold text-blue-400">Edit Mode Active</p>
                <p className="text-sm text-blue-300">Editing: {book.title}</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-[#D4AF37] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Edit Book Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">ISBN *</label>
                <input
                  type="text"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="978-81-XXXXX-XX-X"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Condition *</label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                  required
                >
                  <option value="new">New</option>
                  <option value="like-new">Like New</option>
                  <option value="used">Used</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Book Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                placeholder="Enter book title"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Author *</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Author name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                  required
                >
                  <option value="Academic">Academic</option>
                  <option value="Competitive Exams">Competitive Exams</option>
                  <option value="School Books">School Books</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Medical">Medical</option>
                  <option value="Literature">Literature</option>
                  <option value="Rare & Vintage">Rare & Vintage</option>
                </select>
              </div>
            </div>

            {/* Book Image Preview */}
            <div>
              <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Book Cover Image</label>
              {bookImage && (
                <div className="mb-4">
                  <img src={bookImage} alt="Book Cover" className="w-40 h-56 object-cover rounded border-2 border-[#8B6F47]" />
                  <p className="text-xs text-[#D4C5AA] mt-2">Current book cover</p>
                </div>
              )}
              <div className="border-2 border-dashed border-[#8B6F47] rounded-lg p-6 bg-[#2C1810] hover:border-[#D4AF37] transition-all">
                <div className="flex flex-col items-center">
                  <BookOpen className="size-12 text-[#8B6F47] mb-3" />
                  <p className="text-[#F5E6D3] font-semibold mb-1">Upload New Cover (Optional)</p>
                  <p className="text-xs text-[#D4C5AA] mb-3">JPG, PNG or WEBP (Max 5MB)</p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="book-image"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          setBookImage(e.target?.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <label
                    htmlFor="book-image"
                    className="px-6 py-2 bg-[#8B6F47] hover:bg-[#D4AF37] text-[#F5E6D3] font-semibold rounded-md cursor-pointer transition-all"
                  >
                    Choose New Image
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                placeholder="Detailed description of the book..."
                required
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">MRP (₹) *</label>
                <input
                  type="number"
                  name="mrp"
                  value={formData.mrp}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Original price"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Selling Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Your price"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Stock *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Available qty"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Language</label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                >
                  <option value="English">English</option>
                  <option value="Bengali">Bengali</option>
                  <option value="English & Bengali">English & Bengali</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Edition</label>
                <input
                  type="text"
                  name="edition"
                  value={formData.edition}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="e.g., 2024 Edition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Publisher</label>
                <input
                  type="text"
                  name="publisher"
                  value={formData.publisher}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Publisher name"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Seller Name</label>
                <input
                  type="text"
                  name="sellerName"
                  value={formData.sellerName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Seller name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Delivery Days *</label>
                <select
                  name="deliveryDays"
                  value={formData.deliveryDays}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                  required
                >
                  <option value="2">2 Days</option>
                  <option value="3">3 Days</option>
                  <option value="4">4 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">7 Days</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold py-3 rounded-md transition-all shadow-lg flex items-center justify-center gap-2 border border-[#D4AF37]/30"
              >
                <Save className="size-5" />
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-6 bg-red-900 hover:bg-red-700 text-[#F5E6D3] font-bold py-3 rounded-md transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Trash2 className="size-5" />
                Delete
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// Customer Shopping View
function CustomerView({ book, user, cart, wishlist, notifications, onLogout, onAddToCart, onToggleWishlist, onMarkNotificationRead, onDeleteNotification, onMarkAllRead, navigate }: any) {
  const [pincode, setPincode] = useState('');
  const [deliveryChecked, setDeliveryChecked] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const bookImages = book.images || (book.image ? [book.image] : ['https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400']);
  const isWishlisted = wishlist.includes(book.id);

  const handleAddToCart = () => {
    onAddToCart({ bookId: book.id, quantity: 1, book });
  };

  const handleBuyNow = () => {
    onAddToCart({ bookId: book.id, quantity: 1, book });
    navigate('/checkout');
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setDeliveryChecked(true);
    }
  };

  const getConditionBadge = () => {
    const badges = {
      'new': { text: 'NEW', color: 'bg-emerald-700 text-white', desc: 'Brand new, sealed' },
      'like-new': { text: 'LIKE NEW', color: 'bg-blue-700 text-white', desc: 'Excellent condition, minimal wear' },
      'used': { text: 'USED', color: 'bg-orange-700 text-white', desc: 'Good condition, may have marks' },
    };
    return badges[book.condition];
  };

  const conditionBadge = getConditionBadge();

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      <Navbar user={user} cart={cart} wishlist={wishlist} notifications={notifications} onLogout={onLogout} onMarkNotificationRead={onMarkNotificationRead} onDeleteNotification={onDeleteNotification} onMarkAllRead={onMarkAllRead} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Link to="/browse" className="inline-flex items-center gap-2 text-[#8B6F47] hover:text-[#D4AF37] font-semibold mb-6 transition-colors">
          <ArrowLeft className="size-4" />
          Back to Browse
        </Link>

        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Image */}
          <div className="relative sticky top-24 w-fit mx-auto">
            <div className="space-y-2">
              {/* Main Image */}
              <img
                src={bookImages[selectedImageIndex]}
                alt={book.title}
                className="w-full h-[500px] rounded-md shadow-2xl block max-w-[400px] object-cover"
              />

              {/* Thumbnail Gallery */}
              <div className="flex gap-2 justify-center pb-0.5">
                {bookImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative rounded border-2 transition-all hover:scale-105 ${
                      selectedImageIndex === index 
                        ? 'border-[#D4AF37] shadow-lg' 
                        : 'border-[#8B6F47] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${book.title} - View ${index + 1}`}
                      className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded"
                    />
                    {selectedImageIndex === index && (
                      <div className="absolute inset-0 border-2 border-[#D4AF37] rounded pointer-events-none"></div>
                    )}
                  </button>
                ))}
              </div>

              {/* Short Description */}
              <div className="bg-[#2C1810] rounded-md p-2.5 border border-[#8B6F47]">
                <p className="text-[#D4C5AA] text-xs leading-relaxed line-clamp-3">
                  {book.description}
                </p>
              </div>
            </div>

            {/* Badges on Image */}
            <div className="absolute top-6 left-6 space-y-2">
              <div className={`${conditionBadge.color} text-xs px-3 py-1.5 rounded-md font-bold shadow-lg`}>
                {conditionBadge.text}
              </div>
              {book.bestseller && (
                <div className="bg-[#D4AF37] text-[#2C1810] text-xs px-3 py-1.5 rounded-md font-bold shadow-lg flex items-center gap-1.5">
                  <Star className="size-3.5 fill-[#2C1810]" />
                  Bestseller
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <div className="bg-[#3D2817] rounded-lg p-4 sm:p-5 border-2 border-[#8B6F47] shadow-xl">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F5E6D3] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {book.title}
              </h1>
              <p className="text-base sm:text-lg text-[#D4C5AA] mb-3 italic">by {book.author}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <div className="flex items-center gap-1.5 bg-[#2C1810] text-[#D4AF37] px-2.5 py-1.5 rounded shadow-md">
                  <span className="font-bold text-base">{book.rating}</span>
                  <Star className="size-4 fill-[#D4AF37]" />
                </div>
                <span className="text-sm text-[#D4C5AA]">{book.reviewCount.toLocaleString()} reviews</span>
                <div className={`${conditionBadge.color} text-xs px-2.5 py-0.5 rounded font-bold`}>
                  {conditionBadge.text}
                </div>
              </div>

              {/* Price */}
              <div className="mb-4 pb-4 border-b-2 border-[#8B6F47]">
                <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-bold text-[#D4AF37]">₹{book.price}</span>
                  {book.mrp > book.price && (
                    <>
                      <span className="text-lg sm:text-xl text-[#A08968] line-through">₹{book.mrp}</span>
                      <span className="bg-red-600 text-white px-2 py-0.5 rounded text-xs font-bold shadow-md">
                        {book.discount}% OFF
                      </span>
                    </>
                  )}
                </div>
                <p className="text-xs text-[#D4C5AA]">Inclusive of all taxes • Free delivery</p>
              </div>

              {/* Stock */}
              {book.stock > 0 ? (
                <div className="flex items-center gap-2 text-emerald-400 font-bold mb-4 bg-emerald-900/20 border-2 border-emerald-700/50 rounded-lg p-2">
                  <CheckCircle className="size-4" />
                  <span className="text-sm">In Stock - {book.stock < 10 ? `Only ${book.stock} left!` : `${book.stock} available`}</span>
                </div>
              ) : (
                <div className="text-red-400 font-bold mb-4 bg-red-900/20 border-2 border-red-700/50 rounded-lg p-2 text-sm">
                  ✗ Out of Stock
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 mb-4">
                {book.stock > 0 && (
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold py-2.5 sm:py-3 rounded-md transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 border border-[#D4AF37]/30"
                  >
                    <ShoppingBag className="size-4" />
                    Add to Cart
                  </button>
                )}
                {book.stock > 0 && (
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold py-2.5 sm:py-3 rounded-md transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 border border-[#D4AF37]/30"
                  >
                    <ShoppingBag className="size-4" />
                    Buy Now
                  </button>
                )}
                <button 
                  onClick={() => onToggleWishlist(book.id)}
                  className={`${isWishlisted ? 'bg-red-900/30 border-red-700' : 'bg-[#2C1810] border-[#8B6F47]'} hover:bg-[#3D2817] border-2 p-2.5 sm:p-3 rounded-md transition-all`}
                >
                  <Heart className={`size-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-[#D4AF37]'}`} />
                </button>
                <button className="bg-[#2C1810] hover:bg-[#3D2817] border-2 border-[#8B6F47] p-2.5 sm:p-3 rounded-md transition-all">
                  <Share2 className="size-5 text-[#D4AF37]" />
                </button>
              </div>

              {/* Pincode Check */}
              <div className="bg-[#2C1810] rounded-lg p-3 border-2 border-[#8B6F47] mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="size-4 text-[#D4AF37]" />
                  <h3 className="font-semibold text-[#F5E6D3] text-sm">Delivery Information</h3>
                </div>
                <form onSubmit={handleCheckPincode} className="flex gap-2">
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter pincode"
                    className="flex-1 px-3 py-1.5 text-sm bg-[#3D2817] border border-[#8B6F47] rounded focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  />
                  <button 
                    type="submit"
                    className="bg-[#8B6F47] hover:bg-[#D4AF37] text-[#F5E6D3] font-semibold px-3 py-1.5 text-sm rounded transition-colors"
                  >
                    Check
                  </button>
                </form>
                {deliveryChecked && (
                  <div className="mt-2 flex items-center gap-2 text-emerald-400 text-xs">
                    <CheckCircle className="size-3" />
                    <span>Delivery available in {book.deliveryDays} days to {pincode}</span>
                  </div>
                )}
              </div>

              {/* Quick Info */}
              <div className="flex items-center gap-3 text-xs text-[#D4C5AA] flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Clock className="size-3 text-emerald-400" />
                  <span>{book.deliveryDays} days delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="size-3 text-emerald-400" />
                  <span>Free shipping</span>
                </div>
              </div>
            </div>

            {/* Seller Info Card */}
            <div className="bg-[#3D2817] rounded-lg p-4 border-2 border-[#8B6F47] shadow-xl">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-[#8B6F47] to-[#6B5537] p-2.5 rounded-lg shadow-md">
                  <MapPin className="size-5 text-[#F5E6D3]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#F5E6D3] mb-0.5 text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {book.sellerName}
                  </h3>
                  <p className="text-xs text-[#D4C5AA] mb-2">College Street, Kolkata</p>
                  
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-1 bg-[#2C1810] text-[#D4AF37] text-xs px-2 py-0.5 rounded">
                      <Star className="size-3 fill-[#D4AF37]" />
                      <span className="font-bold">{book.seller?.rating || 4.8}</span>
                    </div>
                    {book.seller && book.seller.yearsInBusiness >= 30 && (
                      <div className="bg-[#D4AF37] text-[#2C1810] text-xs px-2 py-0.5 rounded font-bold flex items-center gap-1">
                        <Award className="size-3" />
                        Legacy Seller
                      </div>
                    )}
                    <span className="text-xs text-emerald-400 font-semibold">
                      {book.seller?.yearsInBusiness || 35}+ years in business
                    </span>
                  </div>

                  <Link
                    to={`/browse?seller=${book.sellerId}`}
                    className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#FFD700] font-semibold text-xs transition-colors"
                  >
                    View all books from this seller →
                  </Link>
                </div>
              </div>
            </div>

            {/* Book Details */}
            <div className="bg-[#3D2817] rounded-lg p-4 border-2 border-[#8B6F47] shadow-xl">
              <h2 className="font-bold text-[#D4AF37] mb-3 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                About this Book
              </h2>
              <p className="text-[#D4C5AA] text-sm leading-relaxed mb-4">{book.description}</p>
              
              <div className="grid sm:grid-cols-2 gap-2">
                <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
                  <p className="text-xs text-[#A08968] mb-0.5">ISBN</p>
                  <p className="font-semibold text-[#F5E6D3] text-xs">{book.isbn}</p>
                </div>
                <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
                  <p className="text-xs text-[#A08968] mb-0.5">Category</p>
                  <p className="font-semibold text-[#F5E6D3] text-xs">{book.category}</p>
                </div>
                {book.language && (
                  <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
                    <p className="text-xs text-[#A08968] mb-0.5">Language</p>
                    <p className="font-semibold text-[#F5E6D3] text-xs">{book.language}</p>
                  </div>
                )}
                {book.edition && (
                  <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
                    <p className="text-xs text-[#A08968] mb-0.5">Edition</p>
                    <p className="font-semibold text-[#F5E6D3] text-xs">{book.edition}</p>
                  </div>
                )}
                {book.publisher && (
                  <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
                    <p className="text-xs text-[#A08968] mb-0.5">Publisher</p>
                    <p className="font-semibold text-[#F5E6D3] text-xs">{book.publisher}</p>
                  </div>
                )}
                <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
                  <p className="text-xs text-[#A08968] mb-0.5">Condition</p>
                  <p className="font-semibold text-[#F5E6D3] text-xs">{conditionBadge.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}