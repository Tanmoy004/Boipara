import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { Heart, ShoppingBag } from 'lucide-react';
import type { User, CartItem, Book } from '../types';
import { mockBooks } from '../data/mockData';

interface WishlistPageProps {
  user: User | null;
  cart: CartItem[];
  wishlist: string[];
  onLogout: () => void;
  onAddToCart: (item: CartItem) => void;
  onToggleWishlist: (bookId: string) => void;
}

export function WishlistPage({ user, cart, wishlist, onLogout, onAddToCart, onToggleWishlist }: WishlistPageProps) {
  const wishlistBooks = mockBooks.filter(book => wishlist.includes(book.id));

  const handleAddToCart = (book: Book, quantity: number) => {
    onAddToCart({ bookId: book.id, quantity, book });
  };

  const handleMoveAllToCart = () => {
    wishlistBooks.forEach(book => {
      if (book.stock > 0) {
        handleAddToCart(book, 1);
      }
    });
    alert(`Added ${wishlistBooks.filter(b => b.stock > 0).length} books to cart!`);
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      <Navbar user={user} cart={cart} wishlist={wishlist} onLogout={onLogout} />

      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex items-center justify-between mb-6 sm:mb-8 pb-4 border-b-2 border-[#8B6F47]">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#2C1810] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              My Wishlist
            </h1>
            <p className="text-[#6B5537]">{wishlistBooks.length} {wishlistBooks.length === 1 ? 'book' : 'books'} saved</p>
          </div>
          {wishlistBooks.length > 0 && (
            <button
              onClick={handleMoveAllToCart}
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold px-6 py-3 rounded-md transition-all shadow-lg"
            >
              <ShoppingBag className="size-5" />
              Add All to Cart
            </button>
          )}
        </div>

        {wishlistBooks.length === 0 ? (
          <div className="bg-[#3D2817] rounded-lg p-12 sm:p-16 text-center border-2 border-[#8B6F47] shadow-xl">
            <Heart className="size-16 sm:size-20 text-[#8B6F47] mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5E6D3] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Wishlist is Empty
            </h2>
            <p className="text-[#D4C5AA] mb-6">Save books you love for later</p>
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold px-6 sm:px-8 py-3 rounded-md transition-all shadow-lg"
            >
              Discover Books
            </Link>
          </div>
        ) : (
          <>
            {/* Mobile: Add All to Cart */}
            <div className="sm:hidden mb-6">
              <button
                onClick={handleMoveAllToCart}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold px-6 py-3 rounded-md transition-all shadow-lg"
              >
                <ShoppingBag className="size-5" />
                Add All to Cart
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {wishlistBooks.map(book => (
                <ProductCard
                  key={book.id}
                  book={book}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={true}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}