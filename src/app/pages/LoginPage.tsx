import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, User, Mail, Lock, Store, Shield } from 'lucide-react';
import type { User as UserType } from '../types';
import { mockUsers } from '../data/mockData';
import apiService from '../../services/apiService';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'customer' | 'seller' | 'admin'>('customer');
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Registration fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [storeName, setStoreName] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (isRegistering) {
        // Handle registration
        const userData = {
          name,
          email,
          password,
          role: userType,
          phone,
          location,
          ...(userType === 'seller' && { storeName })
        };
        
        const response = await apiService.register(userData);
        onLogin(response.seller);
        
        if (userType === 'seller') {
          navigate('/seller/dashboard');
        } else {
          navigate('/');
        }
      } else {
        // Handle login
        const response = await apiService.login({ email, password });
        onLogin(response.seller);
        
        if (response.seller.role === 'seller') {
          navigate('/seller/dashboard');
        } else if (response.seller.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    }
  };

  const handleGuestContinue = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F5E6D3] flex items-center justify-center p-4" style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1689710214746-c0094c4bac56?w=1920")',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="absolute inset-0 bg-[#2C1810]/85"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#3D2817] rounded-lg shadow-2xl border-2 border-[#8B6F47] p-3 sm:p-4">
          {/* Vintage Corner Ornaments */}
          <div className="absolute top-1.5 left-1.5 w-6 h-6 border-t border-l border-[#D4AF37] opacity-50"></div>
          <div className="absolute top-1.5 right-1.5 w-6 h-6 border-t border-r border-[#D4AF37] opacity-50"></div>
          <div className="absolute bottom-1.5 left-1.5 w-6 h-6 border-b border-l border-[#D4AF37] opacity-50"></div>
          <div className="absolute bottom-1.5 right-1.5 w-6 h-6 border-b border-r border-[#D4AF37] opacity-50"></div>

          {/* Logo */}
          <div className="flex justify-center mb-2">
            <div className="bg-gradient-to-br from-[#8B6F47] to-[#6B5537] p-2 rounded-lg shadow-lg">
              <BookOpen className="size-6 text-[#F5E6D3]" />
            </div>
          </div>

          <div className="text-center mb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F5E6D3] mb-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>
              BOI PARA
            </h2>
            <p className="text-[#D4AF37] text-xs font-medium">From College Street to Your Doorstep</p>
          </div>

          {/* User Type Selection */}
          <div className="mb-3">
            <label className="block text-xs font-semibold text-[#D4AF37] mb-1.5">I am a:</label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setUserType('customer')}
                className={`p-1.5 rounded-lg border-2 transition-all ${
                  userType === 'customer'
                    ? 'border-[#D4AF37] bg-[#2C1810]'
                    : 'border-[#8B6F47] hover:border-[#D4AF37]'
                }`}
              >
                <User className={`size-3.5 mx-auto mb-0.5 ${userType === 'customer' ? 'text-[#D4AF37]' : 'text-[#A08968]'}`} />
                <p className={`text-xs font-semibold ${userType === 'customer' ? 'text-[#D4AF37]' : 'text-[#D4C5AA]'}`}>
                  Customer
                </p>
              </button>
              <button
                type="button"
                onClick={() => setUserType('seller')}
                className={`p-1.5 rounded-lg border-2 transition-all ${
                  userType === 'seller'
                    ? 'border-[#D4AF37] bg-[#2C1810]'
                    : 'border-[#8B6F47] hover:border-[#D4AF37]'
                }`}
              >
                <Store className={`size-3.5 mx-auto mb-0.5 ${userType === 'seller' ? 'text-[#D4AF37]' : 'text-[#A08968]'}`} />
                <p className={`text-xs font-semibold ${userType === 'seller' ? 'text-[#D4AF37]' : 'text-[#D4C5AA]'}`}>
                  Seller
                </p>
              </button>
              <button
                type="button"
                onClick={() => setUserType('admin')}
                className={`p-1.5 rounded-lg border-2 transition-all ${
                  userType === 'admin'
                    ? 'border-[#D4AF37] bg-[#2C1810]'
                    : 'border-[#8B6F47] hover:border-[#D4AF37]'
                }`}
              >
                <Shield className={`size-3.5 mx-auto mb-0.5 ${userType === 'admin' ? 'text-[#D4AF37]' : 'text-[#A08968]'}`} />
                <p className={`text-xs font-semibold ${userType === 'admin' ? 'text-[#D4AF37]' : 'text-[#D4C5AA]'}`}>
                  Admin
                </p>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5 mb-3">
            {/* Registration-only fields */}
            {isRegistering && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#D4AF37] mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#8B6F47]" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-[#F5E6D3] placeholder-[#A08968] text-sm"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                {userType === 'seller' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#D4AF37] mb-1">Store Name</label>
                    <div className="relative">
                      <Store className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#8B6F47]" />
                      <input
                        type="text"
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-[#F5E6D3] placeholder-[#A08968] text-sm"
                        placeholder="Your bookstore name"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#D4AF37] mb-1">Phone Number</label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#8B6F47]" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-[#F5E6D3] placeholder-[#A08968] text-sm"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#D4AF37] mb-1">Location</label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#8B6F47]" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-[#F5E6D3] placeholder-[#A08968] text-sm"
                      placeholder={userType === 'seller' ? 'College Street, Kolkata' : 'Your city, area'}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#D4AF37] mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#8B6F47]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-[#F5E6D3] placeholder-[#A08968] text-sm"
                  placeholder={isRegistering ? 'your.email@example.com' : `${userType}@test.com`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#D4AF37] mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#8B6F47]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-[#2C1810] border-2 border-[#8B6F47] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent text-[#F5E6D3] placeholder-[#A08968] text-sm"
                  placeholder={isRegistering ? 'Create a strong password' : 'Enter password'}
                  required={isRegistering}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#8B6F47] to-[#6B5537] hover:from-[#D4AF37] hover:to-[#B8941F] text-[#F5E6D3] font-bold py-2 rounded-md transition-all shadow-lg hover:shadow-xl border border-[#D4AF37]/30 text-sm"
            >
              {isRegistering ? 'Create Account' : 'Sign In'}
            </button>

            {/* Toggle between Sign In / Sign Up */}
            {userType !== 'admin' && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setIsRegistering(!isRegistering)}
                  className="text-[#D4AF37] hover:text-[#FFD700] text-xs font-semibold transition-colors"
                >
                  {isRegistering ? '← Back to Sign In' : "Don't have an account? Sign Up →"}
                </button>
              </div>
            )}
          </form>

          {/* Guest Browse Option */}
          <div className="relative mb-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#8B6F47]"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-[#3D2817] text-[#D4C5AA]">or</span>
            </div>
          </div>

          <button
            onClick={handleGuestContinue}
            className="w-full bg-[#2C1810] hover:bg-[#3D2817] border-2 border-[#8B6F47] text-[#F5E6D3] font-semibold py-2 rounded-md transition-all mb-3 text-sm"
          >
            Continue as Guest
          </button>

          <div className="p-2.5 bg-[#2C1810] rounded-md border border-[#8B6F47]">
            <p className="text-xs text-[#D4AF37] font-semibold mb-1">Demo Accounts:</p>
            <div className="space-y-0 text-xs text-[#D4C5AA] leading-tight">
              <p>• Customer: customer@test.com</p>
              <p>• Seller: seller@test.com</p>
              <p>• Admin: admin@test.com</p>
              <p className="text-[#A08968] mt-1">Any password works</p>
            </div>
          </div>

          <div className="mt-3 text-center">
            <Link to="/" className="text-[#D4AF37] hover:text-[#FFD700] text-xs font-semibold transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Trust Message */}
        <div className="mt-6 text-center text-[#F5E6D3] text-sm bg-[#3D2817]/80 backdrop-blur-sm rounded-lg p-4 border border-[#8B6F47]">
          <p className="mb-1">🔒 Your data is secure with us</p>
          <p className="text-[#D4C5AA] text-xs">Browse freely, buy with confidence</p>
        </div>
      </div>
    </div>
  );
}