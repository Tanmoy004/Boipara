import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, X, ArrowLeft } from 'lucide-react';
import type { User, CartItem, Book } from '../types';
import { mockBooks } from '../data/mockData';

interface BrowsePageProps {
  user: User | null;
  cart: CartItem[];
  wishlist: string[];
  onLogout: () => void;
  onAddToCart: (item: CartItem) => void;
  onToggleWishlist: (bookId: string) => void;
}

export function BrowsePage({ user, cart, wishlist, onLogout, onAddToCart, onToggleWishlist }: BrowsePageProps) {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCondition, setSelectedCondition] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [sortBy, setSortBy] = useState('popularity');
  const [showFilters, setShowFilters] = useState(true);
  
  // Load all books including seller-uploaded ones
  const [allBooks, setAllBooks] = useState<Book[]>(mockBooks);

  const loadBooksFromStorage = () => {
    // Load seller books from localStorage
    const storedBooks = localStorage.getItem('sellerBooks');
    console.log('🔍 Browse: Checking localStorage for sellerBooks...');
    
    if (storedBooks) {
      try {
        const sellerBooks = JSON.parse(storedBooks);
        console.log('📦 Browse: Found', sellerBooks.length, 'seller books in localStorage:', sellerBooks);
        
        const mergedBooks = [...mockBooks];
        sellerBooks.forEach((book: Book) => {
          if (!mergedBooks.find(b => b.id === book.id)) {
            mergedBooks.push(book);
          }
        });
        setAllBooks(mergedBooks);
        console.log('✅ Browse: Total books loaded:', mergedBooks.length, '(Demo:', mockBooks.length, '+ Seller:', sellerBooks.length, ')');
      } catch (error) {
        console.error('❌ Error loading seller books:', error);
      }
    } else {
      console.log('⚠️ Browse: No seller books found in localStorage');
    }
  };

  useEffect(() => {
    loadBooksFromStorage();
  }, []);

  const searchQuery = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category');
  const bestsellersParam = searchParams.get('bestsellers');
  const sellerParam = searchParams.get('seller');

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  const categories = [...new Set(allBooks.map(b => b.category))];

  let filteredBooks = allBooks.filter(book => {
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    const matchesCondition = selectedCondition === 'all' || book.condition === selectedCondition;
    const matchesPrice = book.price >= priceRange[0] && book.price <= priceRange[1];
    const matchesSearch = !searchQuery || 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);
    const matchesBestsellers = !bestsellersParam || book.bestseller;
    const matchesSeller = !sellerParam || book.sellerId === sellerParam;

    return matchesCategory && matchesCondition && matchesPrice && matchesSearch && matchesBestsellers && matchesSeller;
  });

  filteredBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'discount': return ((b.mrp - b.price) / b.mrp) - ((a.mrp - a.price) / a.mrp);
      case 'delivery': return a.deliveryDays - b.deliveryDays;
      default: return b.reviewCount - a.reviewCount;
    }
  });

  const handleAddToCart = (book: Book, quantity: number) => {
    onAddToCart({ bookId: book.id, quantity, book });
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      <Navbar user={user} cart={cart} wishlist={wishlist} onLogout={onLogout} />

      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back to Home Button */}
        <Link 
          to="/"
          className="inline-flex items-center gap-2 mb-6 px-4 py-2.5 bg-[#3D2817] hover:bg-[#8B6F47] border-2 border-[#8B6F47] hover:border-[#D4AF37] rounded-lg transition-all shadow-md group"
        >
          <ArrowLeft className="size-5 text-[#D4AF37] group-hover:text-[#F5E6D3] transition-colors" />
          <span className="font-semibold text-[#F5E6D3]">Back to Home</span>
        </Link>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-full lg:w-64 flex-shrink-0">
              <div className="bg-[#3D2817] rounded-lg p-5 shadow-xl border-2 border-[#8B6F47] lg:sticky lg:top-24">
                <div className="flex items-center justify-between mb-5 pb-5 border-b-2 border-[#8B6F47]">
                  <h3 className="font-bold text-[#D4AF37]" style={{ fontFamily: "'Playfair Display', serif" }}>Filters</h3>
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden p-1 hover:bg-[#4D3827] rounded transition-colors"
                  >
                    <X className="size-4 text-[#F5E6D3]" />
                  </button>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-[#F5E6D3] text-sm">Category</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === 'all'}
                        onChange={() => setSelectedCategory('all')}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">All Categories</span>
                    </label>
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                          className="w-4 h-4 accent-[#D4AF37]"
                        />
                        <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Condition Filter */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-[#F5E6D3] text-sm">Condition</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={selectedCondition === 'all'}
                        onChange={() => setSelectedCondition('all')}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">All Conditions</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={selectedCondition === 'new'}
                        onChange={() => setSelectedCondition('new')}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">New</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={selectedCondition === 'like-new'}
                        onChange={() => setSelectedCondition('like-new')}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">Like New</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={selectedCondition === 'used'}
                        onChange={() => setSelectedCondition('used')}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">Used</span>
                    </label>
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-[#F5E6D3] text-sm">Price Range</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={priceRange[0] === 0 && priceRange[1] === 2000}
                        onChange={() => setPriceRange([0, 2000])}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">All Prices</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={priceRange[0] === 0 && priceRange[1] === 300}
                        onChange={() => setPriceRange([0, 300])}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">Under ₹300</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={priceRange[0] === 300 && priceRange[1] === 500}
                        onChange={() => setPriceRange([300, 500])}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">₹300 - ₹500</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        checked={priceRange[0] === 500 && priceRange[1] === 2000}
                        onChange={() => setPriceRange([500, 2000])}
                        className="w-4 h-4 accent-[#D4AF37]"
                      />
                      <span className="text-sm text-[#D4C5AA] group-hover:text-[#D4AF37] transition-colors">Above ₹500</span>
                    </label>
                  </div>
                </div>

                {/* Clear Filters */}
                <button 
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedCondition('all');
                    setPriceRange([0, 2000]);
                  }}
                  className="w-full bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold py-2 rounded-md transition-all shadow-md text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-[#3D2817] rounded-lg p-4 mb-6 shadow-lg border-2 border-[#8B6F47]">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="font-bold text-[#F5E6D3]">
                    {filteredBooks.length} {filteredBooks.length === 1 ? 'Book' : 'Books'}
                  </p>
                  {searchQuery && (
                    <p className="text-sm text-[#D4C5AA] mt-0.5">
                      for "{searchQuery}"
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {!showFilters && (
                    <button
                      onClick={() => setShowFilters(true)}
                      className="bg-[#8B6F47] hover:bg-[#D4AF37] text-[#F5E6D3] px-4 py-2 rounded-md flex items-center gap-2 text-sm font-semibold transition-all"
                    >
                      <SlidersHorizontal className="size-4" />
                      Filters
                    </button>
                  )}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-sm text-[#F5E6D3]"
                  >
                    <option value="popularity">Popularity</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                    <option value="discount">Discount</option>
                    <option value="delivery">Fastest Delivery</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products */}
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredBooks.map(book => (
                  <ProductCard 
                    key={book.id} 
                    book={book} 
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlist.includes(book.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-[#3D2817] rounded-lg p-12 text-center shadow-xl border-2 border-[#8B6F47]">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-2xl font-bold text-[#F5E6D3] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>No Books Found</h3>
                <p className="text-[#D4C5AA] mb-4">Try adjusting your filters or search terms</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedCondition('all');
                    setPriceRange([0, 2000]);
                  }}
                  className="bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold px-6 py-2 rounded-md transition-all shadow-md"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}