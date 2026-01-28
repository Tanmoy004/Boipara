import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { RefreshCw, IndianRupee, Upload, X } from 'lucide-react';
import type { User, CartItem, BuybackRequest } from '../types';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface BuybackPageProps {
  user: User | null;
  cart: CartItem[];
  onLogout: () => void;
  onSubmitBuyback?: (request: BuybackRequest) => void;
}

export function BuybackPage({ user, cart, onLogout, onSubmitBuyback }: BuybackPageProps) {
  const [isbn, setIsbn] = useState('');
  const [condition, setCondition] = useState<'like-new' | 'good' | 'fair'>('like-new');
  const [offeredPrice, setOfferedPrice] = useState<number | null>(null);
  const [bookImage, setBookImage] = useState<string | null>(null);
  
  // Book information fields
  const [bookName, setBookName] = useState('');
  const [publisherName, setPublisherName] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [edition, setEdition] = useState('');
  const [publicationYear, setPublicationYear] = useState('');
  const [mrp, setMrp] = useState('');
  
  // Detailed condition questions
  const [pageCondition, setPageCondition] = useState('pristine');
  const [bindingCondition, setBindingCondition] = useState('perfect');
  const [coverCondition, setCoverCondition] = useState('like-new');
  const [writingMarks, setWritingMarks] = useState('none');
  const [damageCondition, setDamageCondition] = useState('no-damage');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBookImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setBookImage(null);
  };

  const handleCheckPrice = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Use entered MRP or default to 250 if not provided
    const basePrice = mrp ? parseFloat(mrp.replace(/[^0-9.]/g, '')) : 250;
    
    // Calculate price based on all conditions
    let priceMultiplier = 0.4; // Start with 40% for perfect condition
    
    // Check each condition and reduce multiplier
    if (pageCondition === 'minor-yellowing') priceMultiplier -= 0.05;
    if (pageCondition === 'yellowed') priceMultiplier -= 0.10;
    if (pageCondition === 'damaged') priceMultiplier -= 0.15;
    
    if (bindingCondition === 'tight') priceMultiplier -= 0.02;
    if (bindingCondition === 'loose') priceMultiplier -= 0.08;
    if (bindingCondition === 'broken') priceMultiplier -= 0.15;
    
    if (coverCondition === 'minor-wear') priceMultiplier -= 0.05;
    if (coverCondition === 'worn') priceMultiplier -= 0.10;
    if (coverCondition === 'damaged') priceMultiplier -= 0.15;
    
    if (writingMarks === 'minimal') priceMultiplier -= 0.05;
    if (writingMarks === 'moderate') priceMultiplier -= 0.10;
    if (writingMarks === 'heavy') priceMultiplier -= 0.20;
    
    if (damageCondition === 'minor-damage') priceMultiplier -= 0.08;
    if (damageCondition === 'moderate-damage') priceMultiplier -= 0.15;
    if (damageCondition === 'severe-damage') priceMultiplier -= 0.25;
    
    // Ensure minimum 5% price
    priceMultiplier = Math.max(0.05, priceMultiplier);
    
    setOfferedPrice(Math.round(basePrice * priceMultiplier));
  };

  const handleAcceptOffer = () => {
    if (!offeredPrice) return;
    
    const request: BuybackRequest = {
      id: `BB-${Date.now()}${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      userId: user?.id || 'guest',
      isbn: isbn || 'N/A',
      bookTitle: bookName,
      author: authorName || 'Unknown',
      condition,
      offeredPrice,
      status: 'pending',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      image: bookImage || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=500&fit=crop',
      publisher: publisherName,
    };
    
    if (onSubmitBuyback) {
      onSubmitBuyback(request);
    }
    
    // Reset form
    setBookName('');
    setPublisherName('');
    setAuthorName('');
    setEdition('');
    setPublicationYear('');
    setMrp('');
    setIsbn('');
    setOfferedPrice(null);
    setBookImage(null);
    setPageCondition('pristine');
    setBindingCondition('perfect');
    setCoverCondition('like-new');
    setWritingMarks('none');
    setDamageCondition('no-damage');
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      <Navbar user={user} cart={cart} onLogout={onLogout} />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#2C1810] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Sell Your Books
          </h1>
          <p className="text-[#6B5537]">Get instant cash for your used books</p>
        </div>

        {/* How it Works */}
        <div className="bg-[#3D2817] rounded-lg p-8 border-2 border-[#8B6F47] shadow-xl mb-8">
          <h2 className="font-bold text-[#D4AF37] mb-6 text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="font-bold text-2xl text-[#2C1810]">1</span>
              </div>
              <h3 className="font-semibold text-[#F5E6D3] mb-2">Enter ISBN</h3>
              <p className="text-sm text-[#D4C5AA]">Enter your book's ISBN number</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="font-bold text-2xl text-white">2</span>
              </div>
              <h3 className="font-semibold text-[#F5E6D3] mb-2">Get Quote</h3>
              <p className="text-sm text-[#D4C5AA]">Receive instant price quote</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#8B6F47] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="font-bold text-2xl text-[#F5E6D3]">3</span>
              </div>
              <h3 className="font-semibold text-[#F5E6D3] mb-2">Get Paid</h3>
              <p className="text-sm text-[#D4C5AA]">We pick up and pay instantly</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[#3D2817] rounded-lg p-8 border-2 border-[#8B6F47] shadow-xl">
          <h2 className="font-bold text-[#D4AF37] mb-6 text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get Your Quote
          </h2>
          
          <form onSubmit={handleCheckPrice} className="space-y-6">
            {/* Book Information Section */}
            <div className="space-y-4 bg-[#2C1810] p-5 rounded-lg border border-[#8B6F47]">
              <h3 className="font-semibold text-[#D4AF37] mb-3">Book Information</h3>
              
              {/* Book Name */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Book Name *</label>
                <input
                  type="text"
                  required
                  value={bookName}
                  onChange={(e) => setBookName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Enter the book title"
                />
              </div>

              {/* Publisher Name */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Publisher Name *</label>
                <input
                  type="text"
                  required
                  value={publisherName}
                  onChange={(e) => setPublisherName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Enter the publisher name"
                />
              </div>

              {/* Author Name */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Author Name</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="Enter the author name (optional)"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Edition */}
                <div>
                  <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Edition</label>
                  <input
                    type="text"
                    value={edition}
                    onChange={(e) => setEdition(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                    placeholder="e.g., 5th"
                  />
                </div>

                {/* Publication Year */}
                <div>
                  <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Publication Year</label>
                  <input
                    type="text"
                    value={publicationYear}
                    onChange={(e) => setPublicationYear(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                    placeholder="e.g., 2020"
                  />
                </div>
              </div>

              {/* MRP */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">MRP</label>
                <input
                  type="text"
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="e.g., ₹500"
                />
              </div>

              {/* ISBN Number - Now Optional */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">ISBN Number</label>
                <input
                  type="text"
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3] placeholder-[#A08968]"
                  placeholder="978-0-123456-78-9 (optional)"
                />
                <p className="text-xs text-[#A08968] mt-2">Find ISBN on the back cover or inside the book</p>
                
                {/* Helper Image */}
                <div className="mt-4 bg-[#3D2817] rounded-lg p-2 border border-[#8B6F47]">
                  <p className="text-xs font-semibold text-[#D4C5AA] mb-1">Where to find ISBN:</p>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1620429928219-88ba915dd0f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwYmFyY29kZSUyMElTQk58ZW58MXx8fHwxNzY3NTk4ODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Book ISBN barcode location"
                    className="w-full h-16 object-cover rounded-lg"
                  />
                  <p className="text-xs text-[#A08968] mt-1 text-center">
                    Look for the barcode on the back cover or inside the book
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#D4AF37] mb-3">Book Condition *</label>
              <div className="grid grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setCondition('like-new')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    condition === 'like-new'
                      ? 'border-emerald-600 bg-emerald-900/30'
                      : 'border-[#8B6F47] hover:border-[#D4AF37]'
                  }`}
                >
                  <p className={`font-semibold ${condition === 'like-new' ? 'text-emerald-400' : 'text-[#D4C5AA]'}`}>
                    Like New
                  </p>
                  <p className="text-xs text-[#A08968]">No marks</p>
                </button>
                <button
                  type="button"
                  onClick={() => setCondition('good')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    condition === 'good'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/20'
                      : 'border-[#8B6F47] hover:border-[#D4AF37]'
                  }`}
                >
                  <p className={`font-semibold ${condition === 'good' ? 'text-[#D4AF37]' : 'text-[#D4C5AA]'}`}>
                    Good
                  </p>
                  <p className="text-xs text-[#A08968]">Minor wear</p>
                </button>
                <button
                  type="button"
                  onClick={() => setCondition('fair')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    condition === 'fair'
                      ? 'border-orange-600 bg-orange-900/30'
                      : 'border-[#8B6F47] hover:border-[#D4AF37]'
                  }`}
                >
                  <p className={`font-semibold ${condition === 'fair' ? 'text-orange-400' : 'text-[#D4C5AA]'}`}>
                    Fair
                  </p>
                  <p className="text-xs text-[#A08968]">Visible wear</p>
                </button>
              </div>
            </div>

            {/* Detailed Condition Questions */}
            <div className="space-y-4 bg-[#2C1810] p-5 rounded-lg border border-[#8B6F47]">
              <h3 className="font-semibold text-[#D4AF37] mb-3">Detailed Condition Assessment</h3>
              
              {/* Page Condition */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Page Condition *</label>
                <select
                  required
                  value={pageCondition}
                  onChange={(e) => setPageCondition(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                >
                  <option value="pristine">Pristine - Like new, crisp pages</option>
                  <option value="minor-yellowing">Minor Yellowing - Slight age-related yellowing</option>
                  <option value="yellowed">Yellowed - Noticeable yellowing throughout</option>
                  <option value="damaged">Damaged - Torn, stained, or heavily yellowed pages</option>
                </select>
              </div>

              {/* Binding Condition */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Binding Condition *</label>
                <select
                  required
                  value={bindingCondition}
                  onChange={(e) => setBindingCondition(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                >
                  <option value="perfect">Perfect - Firm and intact</option>
                  <option value="tight">Tight - Very good, no issues</option>
                  <option value="loose">Loose - Some pages coming loose</option>
                  <option value="broken">Broken - Spine damaged or pages falling out</option>
                </select>
              </div>

              {/* Cover Condition */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Cover Condition *</label>
                <select
                  required
                  value={coverCondition}
                  onChange={(e) => setCoverCondition(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                >
                  <option value="like-new">Like New - No visible wear</option>
                  <option value="minor-wear">Minor Wear - Light scuffing or creases</option>
                  <option value="worn">Worn - Visible wear, scratches, or fading</option>
                  <option value="damaged">Damaged - Torn, heavily worn, or stained</option>
                </select>
              </div>

              {/* Writing/Markings */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Writing or Markings *</label>
                <select
                  required
                  value={writingMarks}
                  onChange={(e) => setWritingMarks(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                >
                  <option value="none">None - No writing or markings</option>
                  <option value="minimal">Minimal - Light highlighting or notes</option>
                  <option value="moderate">Moderate - Multiple highlighted sections or notes</option>
                  <option value="heavy">Heavy - Extensive writing, highlighting, or markings</option>
                </select>
              </div>

              {/* Damage Assessment */}
              <div>
                <label className="block text-sm font-semibold text-[#D4C5AA] mb-2">Overall Damage Assessment *</label>
                <select
                  required
                  value={damageCondition}
                  onChange={(e) => setDamageCondition(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#3D2817] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#F5E6D3]"
                >
                  <option value="no-damage">No Damage - Excellent condition</option>
                  <option value="minor-damage">Minor Damage - Small issues (bent corners, light wear)</option>
                  <option value="moderate-damage">Moderate Damage - Noticeable issues (water spots, tears)</option>
                  <option value="severe-damage">Severe Damage - Major structural or cosmetic issues</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#D4AF37] mb-2">Upload Book Image</label>
              <div className="flex items-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="bookImageUpload"
                />
                <label
                  htmlFor="bookImageUpload"
                  className="bg-[#8B6F47] hover:bg-[#6B5537] text-[#F5E6D3] font-bold py-2 px-4 rounded-md transition-all shadow-lg flex items-center justify-center gap-2 border border-[#D4AF37]/30 cursor-pointer"
                >
                  <Upload className="size-5" />
                  Upload
                </label>
                {bookImage && (
                  <button
                    onClick={handleRemoveImage}
                    className="bg-[#8B6F47] hover:bg-[#6B5537] text-[#F5E6D3] font-bold py-2 px-4 rounded-md transition-all shadow-lg flex items-center justify-center gap-2 border border-[#D4AF37]/30 cursor-pointer ml-2"
                  >
                    <X className="size-5" />
                    Remove
                  </button>
                )}
              </div>
              {bookImage && (
                <div className="mt-4">
                  <img
                    src={bookImage}
                    alt="Book"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            {!offeredPrice && (
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold py-3 rounded-md transition-all shadow-lg flex items-center justify-center gap-2 border border-[#D4AF37]/30"
              >
                <IndianRupee className="size-5" />
                Get Instant Quote
              </button>
            )}
          </form>

          {offeredPrice && (
            <div className="mt-8 p-6 bg-emerald-900/30 rounded-lg border-2 border-emerald-700/50">
              <div className="text-center mb-6">
                <p className="text-[#D4C5AA] mb-2">We'll pay you</p>
                <p className="text-6xl font-bold text-emerald-400">₹{offeredPrice}</p>
                <p className="text-sm text-[#D4C5AA] mt-2">for this book in {condition} condition</p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleAcceptOffer}
                  className="flex-1 bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-3 rounded-md transition-all shadow-lg"
                >
                  Accept Offer
                </button>
                <button
                  onClick={() => setOfferedPrice(null)}
                  className="flex-1 bg-[#8B6F47] hover:bg-[#6B5537] text-[#F5E6D3] font-bold py-3 rounded-md transition-all shadow-lg"
                >
                  Try Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}