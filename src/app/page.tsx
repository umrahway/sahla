'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth, User } from '@/context/AuthContext';
import dynamic from 'next/dynamic';

// Dynamically import AdminPanel to avoid SSR issues
const AdminPanel = dynamic(() => import('@/components/admin/AdminPanel').then(mod => ({ default: mod.AdminPanel })), { ssr: false });
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import {
  Plane,
  Hotel,
  Star,
  Users,
  Clock,
  Phone,
  Mail,
  MapPin,
  Shield,
  Heart,
  Menu,
  X,
  ChevronRight,
  CheckCircle,
  Calendar,
  Building,
  Utensils,
  Car,
  Award,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
  Quote,
  UserCircle,
  LogOut,
  Package,
  CreditCard,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  Globe,
  Headphones,
  Zap,
  ArrowUpRight,
  Upload
} from 'lucide-react';

// Types
interface PackageData {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  currency: string;
  availableSeats: number;
  bookedSeats: number;
  startDate: string;
  endDate: string;
  images: string[];
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[];
  exclusions: string[];
  makkahHotel: HotelData | null;
  madinahHotel: HotelData | null;
  avgRating: number;
  reviewCount: number;
  featured: boolean;
}

interface HotelData {
  id: string;
  name: string;
  city: string;
  rating: number;
  distanceToHaram: number | null;
  amenities: string[];
  description: string | null;
  images: string[];
}

interface ReviewData {
  id: string;
  rating: number;
  title: string | null;
  comment: string;
  user: { name: string | null };
  createdAt: string;
}

interface BookingData {
  id: string;
  referenceNumber: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  travelDate: string;
  returnDate: string;
  roomType: string;
  roomCount: number;
  specialRequests: string | null;
  createdAt: string;
  package: {
    id: string;
    name: string;
    duration: number;
    images: string[];
  };
  travelers: {
    id: string;
    firstName: string;
    lastName: string;
  }[];
}

// Modern Header Component
function Header({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  const { user, logout, isMounted } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'packages', 'about', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Modern Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center">
                  <Sparkles className="w-2.5 h-2.5 text-white" />
                </div>
              </div>
              <div>
                <h1 className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                  Sahlaway
                </h1>
                <p className={`text-[10px] font-medium tracking-wide ${isScrolled ? 'text-emerald-600' : 'text-emerald-300'}`}>
                  Book Smart. Travel Easy.
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {['Home', 'Packages', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isScrolled
                      ? activeSection === item.toLowerCase()
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      : activeSection === item.toLowerCase()
                      ? 'bg-white/20 text-white backdrop-blur-sm'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {!isMounted ? (
                // Show placeholder during SSR to prevent hydration mismatch
                <>
                  <div className="w-16 h-9 bg-white/20 rounded-full animate-pulse" />
                  <div className="w-24 h-9 bg-white/20 rounded-full animate-pulse" />
                </>
              ) : user ? (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      // Check role directly from user object
                      const isAdminUser = user.role === 'ADMIN';
                      const isManagerUser = user.role === 'MANAGER' || isAdminUser;
                      
                      if (isManagerUser) {
                        onOpenAdmin();
                      } else {
                        setShowDashboard(true);
                      }
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      isScrolled 
                        ? 'text-gray-700 hover:bg-gray-100' 
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white text-sm font-semibold">
                      {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                    </div>
                    <span>{user.name?.split(' ')[0] || 'User'}</span>
                    {(user.role === 'ADMIN' || user.role === 'MANAGER') && <Shield className="w-3 h-3 text-amber-400" />}
                  </button>
                  <button
                    onClick={logout}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      isScrolled 
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                        : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                    }`}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      isScrolled 
                        ? 'text-gray-700 hover:bg-gray-100' 
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setShowRegisterModal(true)}
                    className="btn-modern px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className={isScrolled ? 'text-gray-900' : 'text-white'} />
              ) : (
                <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass mt-2 mx-4 rounded-2xl overflow-hidden animate-scale-in">
            <div className="p-4 space-y-2">
              {['Home', 'Packages', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                >
                  {item}
                </button>
              ))}
              <Separator className="my-3" />
              {!isMounted ? (
                <div className="flex flex-col gap-2 pt-2">
                  <div className="w-full h-10 bg-gray-200 rounded-xl animate-pulse" />
                  <div className="w-full h-10 bg-gray-200 rounded-xl animate-pulse" />
                </div>
              ) : user ? (
                <>
                  <button
                    onClick={() => {
                      const isAdminUser = user.role === 'ADMIN';
                      const isManagerUser = user.role === 'MANAGER' || isAdminUser;
                      
                      if (isManagerUser) {
                        onOpenAdmin();
                      } else {
                        setShowDashboard(true);
                      }
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    {user.role === 'ADMIN' || user.role === 'MANAGER' ? (
                      <Shield className="w-5 h-5 text-amber-500" />
                    ) : (
                      <UserCircle className="w-5 h-5 text-gray-500" />
                    )}
                    <span className="font-medium">
                      {user.role === 'ADMIN' || user.role === 'MANAGER' ? 'Admin Panel' : 'Dashboard'}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    variant="outline"
                    className="w-full rounded-xl"
                    onClick={() => {
                      setShowLoginModal(true);
                      setIsMenuOpen(false);
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    className="w-full btn-modern rounded-xl"
                    onClick={() => {
                      setShowRegisterModal(true);
                      setIsMenuOpen(false);
                    }}
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <LoginModal open={showLoginModal} onOpenChange={setShowLoginModal} onSwitchToRegister={() => {
        setShowLoginModal(false);
        setShowRegisterModal(true);
      }} />

      <RegisterModal open={showRegisterModal} onOpenChange={setShowRegisterModal} onSwitchToLogin={() => {
        setShowRegisterModal(false);
        setShowLoginModal(true);
      }} />

      <DashboardModal open={showDashboard} onOpenChange={setShowDashboard} />
    </>
  );
}

// Modern Login Modal
function LoginModal({ 
  open, 
  onOpenChange, 
  onSwitchToRegister 
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onSwitchToRegister: () => void;
}) {
  const { login } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const result = await login(email, password);

    if (result.success) {
      toast({
        title: 'Welcome back!',
        description: 'You have successfully logged in.',
      });
      onOpenChange(false);
      setEmail('');
      setPassword('');
    } else {
      toast({
        variant: 'destructive',
        title: 'Login failed',
        description: result.error || 'Please check your credentials and try again.',
      });
    }

    setIsLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-2xl border-0 shadow-2xl">
        <DialogHeader className="text-center pt-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25 mb-4">
            <UserCircle className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold">Welcome Back</DialogTitle>
          <DialogDescription>
            Sign in to your Sahlaway account
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-modern h-12"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-modern h-12 pr-10"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full btn-modern h-12 rounded-xl text-base font-semibold"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
        <div className="text-center text-sm text-muted-foreground mt-4">
          Don&apos;t have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-emerald-600 hover:text-emerald-700 font-semibold"
          >
            Create one
          </button>
        </div>
        <div className="mt-4 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl text-xs text-muted-foreground">
          <p className="font-semibold text-gray-700 mb-2">Demo Credentials:</p>
          <p className="font-mono">admin@sahlaway.com / admin123</p>
          <p className="font-mono">manager@sahlaway.com / manager123</p>
          <p className="font-mono">customer@example.com / customer123</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Modern Register Modal
function RegisterModal({ 
  open, 
  onOpenChange, 
  onSwitchToLogin 
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onSwitchToLogin: () => void;
}) {
  const { register } = useAuth();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    nationality: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Passwords do not match.',
      });
      return;
    }

    if (!acceptTerms) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please accept the terms and conditions.',
      });
      return;
    }

    setIsLoading(true);

    const result = await register({
      email: formData.email,
      password: formData.password,
      name: formData.name,
      phone: formData.phone || undefined,
      nationality: formData.nationality || undefined,
    });

    if (result.success) {
      toast({
        title: 'Account created!',
        description: 'Welcome to Sahlaway. You are now logged in.',
      });
      onOpenChange(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        nationality: '',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Registration failed',
        description: result.error || 'Please try again.',
      });
    }

    setIsLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border-0 shadow-2xl">
        <DialogHeader className="text-center pt-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-400/25 mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold">Create Account</DialogTitle>
          <DialogDescription>
            Join Sahlaway for a blessed journey
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="register-name">Full Name *</Label>
            <Input
              id="register-name"
              placeholder="Ahmed Mohammed"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-modern h-12"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-email">Email *</Label>
            <Input
              id="register-email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-modern h-12"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="register-phone">Phone</Label>
              <Input
                id="register-phone"
                type="tel"
                placeholder="+966 50 XXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-modern h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-nationality">Nationality</Label>
              <Input
                id="register-nationality"
                placeholder="Saudi"
                value={formData.nationality}
                onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                className="input-modern h-12"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-password">Password *</Label>
            <div className="relative">
              <Input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input-modern h-12 pr-10"
                required
                minLength={6}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-confirm-password">Confirm Password *</Label>
            <Input
              id="register-confirm-password"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="input-modern h-12"
              required
            />
          </div>
          <div className="flex items-center space-x-3 py-2">
            <Checkbox
              id="terms"
              checked={acceptTerms}
              onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
              className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
            />
            <label
              htmlFor="terms"
              className="text-sm text-muted-foreground cursor-pointer leading-tight"
            >
              I accept the{' '}
              <span className="text-emerald-600 font-medium">Terms and Conditions</span>
            </label>
          </div>
          <Button
            type="submit"
            className="w-full btn-modern h-12 rounded-xl text-base font-semibold"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>
        <div className="text-center text-sm text-muted-foreground mt-4">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-emerald-600 hover:text-emerald-700 font-semibold"
          >
            Sign in
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Modern Dashboard Modal
function DashboardModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchBookings = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const response = await fetch(`/api/bookings?userId=${user.id}`);
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    if (open && user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchBookings();
    }
  }, [open, user, fetchBookings]);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-emerald-100 text-emerald-700';
      case 'pending':
        return 'bg-amber-100 text-amber-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPaymentStatusStyle = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-emerald-100 text-emerald-700';
      case 'partial':
        return 'bg-amber-100 text-amber-700';
      case 'unpaid':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl border-0 shadow-2xl p-0">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">My Dashboard</DialogTitle>
            <DialogDescription className="text-emerald-100">
              Manage your bookings and account settings
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="p-6">
          <Tabs defaultValue="bookings">
            <TabsList className="bg-gray-100 p-1 rounded-xl mb-6">
              <TabsTrigger value="bookings" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">My Bookings</TabsTrigger>
              <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="bookings">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <Package className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-muted-foreground font-medium">No bookings yet</p>
                  <Button
                    className="mt-4 btn-modern rounded-xl"
                    onClick={() => {
                      onOpenChange(false);
                      document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Browse Packages
                  </Button>
                </div>
              ) : (
                <ScrollArea className="h-[350px] pr-2">
                  <div className="space-y-3">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="card-modern p-4 rounded-xl">
                        <div className="flex flex-col sm:flex-row gap-4">
                          <div className="flex-shrink-0">
                            <img
                              src={booking.package.images[0] || '/images/packages/standard-1.jpg'}
                              alt={booking.package.name}
                              className="w-full sm:w-28 h-20 object-cover rounded-lg"
                            />
                          </div>
                          <div className="flex-grow">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                              <div>
                                <h3 className="font-semibold text-gray-900">{booking.package.name}</h3>
                                <p className="text-sm text-muted-foreground font-mono">
                                  {booking.referenceNumber}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusStyle(booking.status)}`}>
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </span>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getPaymentStatusStyle(booking.paymentStatus)}`}>
                                  {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                                </span>
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {new Date(booking.travelDate).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Users className="w-4 h-4" />
                                {booking.travelers.length} Traveler(s)
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Hotel className="w-4 h-4" />
                                {booking.roomType}
                              </span>
                              <span className="flex items-center gap-1.5 font-semibold text-emerald-600">
                                {booking.totalAmount.toLocaleString()} MUR
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </TabsContent>

            <TabsContent value="profile">
              <div className="card-modern rounded-xl overflow-hidden">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b">
                  <h3 className="font-semibold text-gray-900">Account Information</h3>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Name</p>
                      <p className="font-medium">{user?.name || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-medium">{user?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Phone</p>
                      <p className="font-medium">{user?.phone || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Nationality</p>
                      <p className="font-medium">{user?.nationality || 'Not provided'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Modern Hero Section
function HeroSection() {
  const { toast } = useToast();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 hero-gradient">
        <div className="absolute inset-0 hero-gradient-overlay" />
      </div>

      {/* Decorative Blobs */}
      <div className="blob blob-primary w-96 h-96 -top-48 -left-48 animate-float" />
      <div className="blob blob-accent w-80 h-80 -bottom-40 -right-40 animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Dot Pattern */}
      <div className="absolute inset-0 dot-pattern opacity-20" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <div className="animate-fade-in-up">
          {/* Modern Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-8">
            <Shield className="w-4 h-4 text-emerald-400" />
            Licensed Umrah Operator
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
            Your Sacred Journey
            <br />
            <span className="text-gradient-gold">Starts Here</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/70 mb-4 font-light max-w-2xl mx-auto">
            Book Smart. Travel Easy. Worship Peacefully.
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-white/50 mb-10 max-w-xl mx-auto">
            Premium Umrah packages with expert guides, luxury accommodations, 
            and seamless arrangements for your spiritual journey.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="btn-gold-modern text-gray-900 font-semibold text-base px-8 h-14 rounded-xl"
              onClick={() => {
                document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Packages
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white hover:text-gray-900 font-semibold text-base px-8 h-14 rounded-xl"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                toast({
                  title: 'Contact Us',
                  description: 'Our team is ready to assist you.',
                });
              }}
            >
              Contact Us
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { label: 'Happy Pilgrims', value: '10,000+' },
              { label: 'Years Experience', value: '15+' },
              { label: 'Partner Hotels', value: '50+' },
              { label: 'Countries Served', value: '30+' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

// Modern Features Section
function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'Licensed Operator',
      description: 'Fully licensed by Saudi Ministry of Hajj and Umrah for complete peace of mind.',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock assistance throughout your sacred journey.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Best Prices',
      description: 'Competitive pricing with no hidden fees. Best value guaranteed.',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Users,
      title: 'Expert Guides',
      description: 'Experienced religious guides for all rituals and spiritual needs.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Hotel,
      title: 'Premium Hotels',
      description: 'Carefully selected hotels near Haram with quality amenities.',
      color: 'from-rose-500 to-rose-600',
    },
    {
      icon: Globe,
      title: 'Global Service',
      description: 'Serving pilgrims from over 30 countries worldwide.',
      color: 'from-cyan-500 to-cyan-600',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="badge-modern mb-4">Why Choose Us</div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Exceptional Service,
            <br />
            <span className="text-gradient-modern">Every Step</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We understand the significance of your spiritual journey and are committed to 
            making it as smooth and meaningful as possible.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-modern p-6 rounded-2xl group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Modern Packages Section
function PackagesSection() {
  const [packages, setPackages] = useState<PackageData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchPackages = useCallback(async () => {
    setIsLoading(true);
    try {
      const url = filter === 'featured' ? '/api/packages?featured=true' : '/api/packages';
      const response = await fetch(url);
      const data = await response.json();
      setPackages(data);
    } catch (error) {
      console.error('Error fetching packages:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load packages. Please try again.',
      });
    }
    setIsLoading(false);
  }, [filter, toast]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPackages();
  }, [fetchPackages]);

  const handleBookNow = (pkg: PackageData) => {
    if (!user) {
      toast({
        title: 'Login Required',
        description: 'Please login to book a package.',
      });
      return;
    }
    setSelectedPackage(pkg);
    setShowBookingModal(true);
  };

  return (
    <section id="packages" className="py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="badge-gold-modern mb-4">Umrah Packages</div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Choose Your
            <br />
            <span className="text-gradient-gold">Blessed Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Select from our carefully crafted Umrah packages designed to suit every 
            budget and preference.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                filter === 'all' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setFilter('featured')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                filter === 'featured' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Featured
            </button>
          </div>
        </div>

        {/* Packages Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onBookNow={handleBookNow}
              />
            ))}
          </div>
        )}
      </div>

      {selectedPackage && (
        <BookingModal
          open={showBookingModal}
          onOpenChange={setShowBookingModal}
          pkg={selectedPackage}
        />
      )}
    </section>
  );
}

// Modern Package Card
function PackageCard({ pkg, onBookNow }: { pkg: PackageData; onBookNow: (pkg: PackageData) => void }) {
  const [showDetails, setShowDetails] = useState(false);
  const availableSeats = pkg.availableSeats - pkg.bookedSeats;
  const occupancyPercent = (pkg.bookedSeats / pkg.availableSeats) * 100;

  return (
    <>
      <div className={`card-modern rounded-2xl overflow-hidden group ${pkg.featured ? 'ring-2 ring-amber-400' : ''}`}>
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={pkg.images[0] || '/images/packages/standard-1.jpg'}
            alt={pkg.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {pkg.featured && (
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 text-xs font-semibold shadow-lg">
                Featured
              </span>
            )}
          </div>
          
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-semibold">
              {pkg.duration} Days
            </span>
          </div>

          {/* Price */}
          <div className="absolute bottom-4 left-4">
            <p className="text-3xl font-bold text-white">
              {pkg.price.toLocaleString()}
              <span className="text-base font-normal text-white/70 ml-1">MUR</span>
            </p>
            <p className="text-sm text-white/70">per person</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{pkg.name}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{pkg.description}</p>

          {/* Hotels */}
          <div className="space-y-2 mb-4">
            {pkg.makkahHotel && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span className="text-muted-foreground">Makkah:</span>
                <span className="font-medium text-gray-900">{pkg.makkahHotel.name}</span>
                <div className="flex ml-auto">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < Math.floor(pkg.makkahHotel!.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                    />
                  ))}
                </div>
              </div>
            )}
            {pkg.madinahHotel && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span className="text-muted-foreground">Madinah:</span>
                <span className="font-medium text-gray-900">{pkg.madinahHotel.name}</span>
                <div className="flex ml-auto">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < Math.floor(pkg.madinahHotel!.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Availability */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Availability</span>
              <span className={`font-medium ${availableSeats <= 5 ? 'text-red-500' : 'text-emerald-600'}`}>
                {availableSeats} seats left
              </span>
            </div>
            <div className="progress-modern">
              <div 
                className={`progress-modern-bar ${occupancyPercent > 80 ? '!bg-gradient-to-r from-red-500 to-red-400' : ''}`}
                style={{ width: `${100 - occupancyPercent}%` }}
              />
            </div>
          </div>

          {/* Rating */}
          {pkg.avgRating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(pkg.avgRating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {pkg.avgRating} ({pkg.reviewCount} reviews)
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 rounded-xl h-11"
              onClick={() => setShowDetails(true)}
            >
              Details
            </Button>
            <Button
              className="flex-1 btn-modern rounded-xl h-11"
              onClick={() => onBookNow(pkg)}
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>

      {/* Package Details Modal */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border-0 shadow-2xl p-0">
          <DialogTitle className="sr-only">{pkg.name} - Package Details</DialogTitle>
          <div className="relative">
            <img
              src={pkg.images[0] || '/images/packages/standard-1.jpg'}
              alt={pkg.name}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex gap-2 mb-3">
                {pkg.featured && (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 text-xs font-semibold">
                    Featured
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                  {pkg.duration} Days
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white">{pkg.name}</h2>
            </div>
          </div>

          <div className="p-6">
            <p className="text-muted-foreground mb-6">{pkg.description}</p>

            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Clock className="w-5 h-5 mx-auto text-emerald-500 mb-2" />
                <p className="text-sm font-semibold text-gray-900">{pkg.duration} Days</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Users className="w-5 h-5 mx-auto text-emerald-500 mb-2" />
                <p className="text-sm font-semibold text-gray-900">{availableSeats} Seats</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Calendar className="w-5 h-5 mx-auto text-emerald-500 mb-2" />
                <p className="text-sm font-semibold text-gray-900">{new Date(pkg.startDate).toLocaleDateString()}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <CreditCard className="w-5 h-5 mx-auto text-emerald-500 mb-2" />
                <p className="text-sm font-semibold text-gray-900">{pkg.price.toLocaleString()} MUR</p>
              </div>
            </div>

            {/* Hotels */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {pkg.makkahHotel && (
                <div className="card-modern p-4 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Makkah Hotel</h4>
                  <p className="font-medium text-emerald-600">{pkg.makkahHotel.name}</p>
                  <div className="flex items-center gap-1 mt-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(pkg.makkahHotel!.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  {pkg.makkahHotel.distanceToHaram && (
                    <p className="text-sm text-muted-foreground">
                      {pkg.makkahHotel.distanceToHaram}m from Haram
                    </p>
                  )}
                </div>
              )}
              {pkg.madinahHotel && (
                <div className="card-modern p-4 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Madinah Hotel</h4>
                  <p className="font-medium text-emerald-600">{pkg.madinahHotel.name}</p>
                  <div className="flex items-center gap-1 mt-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(pkg.madinahHotel!.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  {pkg.madinahHotel.distanceToHaram && (
                    <p className="text-sm text-muted-foreground">
                      {pkg.madinahHotel.distanceToHaram}m from Haram
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Itinerary */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Itinerary</h4>
              <ScrollArea className="h-48">
                <div className="space-y-3">
                  {pkg.itinerary.map((day, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {day.day}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{day.title}</p>
                        <p className="text-sm text-muted-foreground">{day.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Inclusions */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Inclusions</h4>
                <ul className="space-y-2">
                  {pkg.inclusions.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {pkg.exclusions && pkg.exclusions.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Exclusions</h4>
                  <ul className="space-y-2">
                    {pkg.exclusions.map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <AlertCircle className="w-4 h-4 text-gray-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {pkg.price.toLocaleString()} <span className="text-base font-normal text-muted-foreground">MUR</span>
                </p>
                <p className="text-sm text-muted-foreground">per person</p>
              </div>
              <Button
                className="btn-modern px-8 h-12 rounded-xl"
                onClick={() => {
                  setShowDetails(false);
                  onBookNow(pkg);
                }}
              >
                Book Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// Booking Modal (continued in next part due to length)
function BookingModal({
  open,
  onOpenChange,
  pkg,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pkg: PackageData;
}) {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  const [travelers, setTravelers] = useState([
    { 
      firstName: '', 
      lastName: '', 
      dateOfBirth: '', 
      gender: 'male', 
      nationality: '', 
      passportNumber: '', 
      passportExpiry: '', 
      relationship: 'self',
      passportCopy: null as File | null,
      vaccinationCard: null as File | null,
    }
  ]);
  const [bookingData, setBookingData] = useState({
    roomType: 'double',
    roomCount: 1,
    contactPhone: '',
    contactEmail: user?.email || '',
    specialRequests: '',
    travelDate: new Date(pkg.startDate).toISOString().split('T')[0],
  });

  useEffect(() => {
    if (user) {
      setBookingData(prev => ({ ...prev, contactEmail: user.email }));
    }
  }, [user]);

  const roomTypePrices: Record<string, number> = {
    single: 1.3,
    double: 1,
    triple: 0.85,
    quad: 0.75,
  };

  const calculateTotal = () => {
    const basePrice = pkg.price * travelers.length;
    const roomMultiplier = roomTypePrices[bookingData.roomType] || 1;
    return Math.round(basePrice * roomMultiplier);
  };

  const addTraveler = () => {
    setTravelers([
      ...travelers,
      { 
        firstName: '', 
        lastName: '', 
        dateOfBirth: '', 
        gender: 'male', 
        nationality: '', 
        passportNumber: '', 
        passportExpiry: '', 
        relationship: 'other',
        passportCopy: null,
        vaccinationCard: null,
      }
    ]);
  };

  const removeTraveler = (index: number) => {
    if (travelers.length > 1) {
      setTravelers(travelers.filter((_, i) => i !== index));
    }
  };

  const updateTraveler = (index: number, field: string, value: string | File | null) => {
    const updated = [...travelers];
    updated[index] = { ...updated[index], [field]: value };
    setTravelers(updated);
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please login to complete booking.',
      });
      return;
    }

    for (const traveler of travelers) {
      if (!traveler.firstName || !traveler.lastName || !traveler.dateOfBirth || !traveler.nationality || !traveler.passportNumber) {
        toast({
          variant: 'destructive',
          title: 'Missing Information',
          description: 'Please fill in all required traveler details.',
        });
        return;
      }
    }

    if (!bookingData.contactPhone || !bookingData.contactEmail) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please provide contact phone and email.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          packageId: pkg.id,
          travelers: travelers.map(t => ({
            firstName: t.firstName,
            lastName: t.lastName,
            dateOfBirth: t.dateOfBirth,
            gender: t.gender,
            nationality: t.nationality,
            passportNumber: t.passportNumber,
            passportExpiry: t.passportExpiry,
            relationship: t.relationship,
          })),
          ...bookingData,
          travelDate: bookingData.travelDate,
          returnDate: new Date(new Date(bookingData.travelDate).getTime() + pkg.duration * 24 * 60 * 60 * 1000).toISOString(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Booking failed');
      }

      // Upload documents for each traveler (optional)
      if (data.travelers) {
        for (let i = 0; i < data.travelers.length; i++) {
          const traveler = travelers[i];
          const travelerId = data.travelers[i].id;

          // Upload passport copy if provided
          if (traveler.passportCopy && travelerId) {
            try {
              const formData = new FormData();
              formData.append('travelerId', travelerId);
              formData.append('documentType', 'passport_copy');
              formData.append('file', traveler.passportCopy);
              await fetch('/api/admin/documents', { method: 'POST', body: formData });
            } catch {
              // Ignore document upload errors
            }
          }

          // Upload vaccination card if provided
          if (traveler.vaccinationCard && travelerId) {
            try {
              const formData = new FormData();
              formData.append('travelerId', travelerId);
              formData.append('documentType', 'vaccination_card');
              formData.append('file', traveler.vaccinationCard);
              await fetch('/api/admin/documents', { method: 'POST', body: formData });
            } catch {
              // Ignore document upload errors
            }
          }
        }
      }

      setReferenceNumber(data.referenceNumber);
      setBookingComplete(true);
      toast({
        title: 'Booking Successful!',
        description: `Your booking reference is ${data.referenceNumber}`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Booking Failed',
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    }
    setIsSubmitting(false);
  };

  const resetModal = () => {
    setStep(1);
    setBookingComplete(false);
    setReferenceNumber('');
    setTravelers([{ 
      firstName: '', 
      lastName: '', 
      dateOfBirth: '', 
      gender: 'male', 
      nationality: '', 
      passportNumber: '', 
      passportExpiry: '', 
      relationship: 'self',
      passportCopy: null,
      vaccinationCard: null,
    }]);
    setBookingData({
      roomType: 'double',
      roomCount: 1,
      contactPhone: '',
      contactEmail: user?.email || '',
      specialRequests: '',
      travelDate: new Date(pkg.startDate).toISOString().split('T')[0],
    });
  };

  if (authLoading) {
    return null;
  }

  if (!user) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="rounded-2xl border-0 shadow-2xl">
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <UserCircle className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-muted-foreground font-medium">Please login to book a package.</p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) resetModal();
    }}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border-0 shadow-2xl p-0">
        {bookingComplete ? (
          <div className="text-center py-12 px-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your Umrah booking has been successfully submitted.
            </p>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mb-6">
              <p className="text-sm text-muted-foreground mb-1">Reference Number</p>
              <p className="text-3xl font-bold text-emerald-600 font-mono">{referenceNumber}</p>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              A confirmation email has been sent to {bookingData.contactEmail}
            </p>
            <Button
              className="btn-modern px-8 h-12 rounded-xl"
              onClick={() => onOpenChange(false)}
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-white">
              <DialogTitle className="text-2xl font-bold">Book {pkg.name}</DialogTitle>
              <DialogDescription className="text-emerald-100">
                Complete the form below to secure your Umrah journey
              </DialogDescription>
            </div>

            <div className="p-6">
              {/* Progress */}
              <div className="flex items-center justify-between mb-8">
                {['Travelers', 'Details', 'Confirm'].map((label, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      step > index + 1 ? 'bg-emerald-500 text-white' :
                      step === index + 1 ? 'bg-emerald-500 text-white' : 
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {step > index + 1 ? <CheckCircle className="w-5 h-5" /> : index + 1}
                    </div>
                    <span className={`text-sm font-medium hidden sm:block ${step >= index + 1 ? 'text-gray-900' : 'text-gray-400'}`}>
                      {label}
                    </span>
                    {index < 2 && (
                      <div className="w-8 sm:w-16 h-0.5 bg-gray-200 mx-2">
                        <div className={`h-full bg-emerald-500 transition-all ${step > index + 1 ? 'w-full' : 'w-0'}`} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Travelers */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Traveler Details</h3>
                    <Button variant="outline" size="sm" onClick={addTraveler} className="rounded-xl">
                      Add Traveler
                    </Button>
                  </div>

                  <ScrollArea className="h-[320px] pr-2">
                    {travelers.map((traveler, index) => (
                      <div key={index} className="card-modern p-4 rounded-xl mb-3">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900">Traveler {index + 1}</h4>
                          {travelers.length > 1 && (
                            <Button variant="ghost" size="sm" onClick={() => removeTraveler(index)}>
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label className="text-sm text-muted-foreground">First Name *</Label>
                            <Input
                              value={traveler.firstName}
                              onChange={(e) => updateTraveler(index, 'firstName', e.target.value)}
                              className="input-modern h-10 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-sm text-muted-foreground">Last Name *</Label>
                            <Input
                              value={traveler.lastName}
                              onChange={(e) => updateTraveler(index, 'lastName', e.target.value)}
                              className="input-modern h-10 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-sm text-muted-foreground">Date of Birth *</Label>
                            <Input
                              type="date"
                              value={traveler.dateOfBirth}
                              onChange={(e) => updateTraveler(index, 'dateOfBirth', e.target.value)}
                              className="input-modern h-10 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-sm text-muted-foreground">Gender</Label>
                            <Select
                              value={traveler.gender}
                              onValueChange={(v) => updateTraveler(index, 'gender', v)}
                            >
                              <SelectTrigger className="h-10 mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className="text-sm text-muted-foreground">Nationality *</Label>
                            <Input
                              value={traveler.nationality}
                              onChange={(e) => updateTraveler(index, 'nationality', e.target.value)}
                              className="input-modern h-10 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-sm text-muted-foreground">Passport No. *</Label>
                            <Input
                              value={traveler.passportNumber}
                              onChange={(e) => updateTraveler(index, 'passportNumber', e.target.value)}
                              className="input-modern h-10 mt-1"
                            />
                          </div>
                        </div>
                        
                        {/* Document Upload Section - Optional */}
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <p className="text-sm font-medium text-gray-700 mb-3">Documents (Optional)</p>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Label className="text-xs text-muted-foreground">Passport Copy</Label>
                              <div className="mt-1">
                                <input
                                  type="file"
                                  id={`passport-${index}`}
                                  accept=".pdf,image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      updateTraveler(index, 'passportCopy', file);
                                    }
                                  }}
                                />
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="w-full h-9 text-xs"
                                  onClick={() => document.getElementById(`passport-${index}`)?.click()}
                                >
                                  {traveler.passportCopy ? (
                                    <span className="text-emerald-600 flex items-center gap-1">
                                      <CheckCircle className="w-3 h-3" />
                                      {traveler.passportCopy.name.slice(0, 15)}...
                                    </span>
                                  ) : (
                                    <span className="flex items-center gap-1">
                                      <Upload className="w-3 h-3" />
                                      Upload PDF/Image
                                    </span>
                                  )}
                                </Button>
                              </div>
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Vaccination Card</Label>
                              <div className="mt-1">
                                <input
                                  type="file"
                                  id={`vaccination-${index}`}
                                  accept=".pdf,image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      updateTraveler(index, 'vaccinationCard', file);
                                    }
                                  }}
                                />
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="w-full h-9 text-xs"
                                  onClick={() => document.getElementById(`vaccination-${index}`)?.click()}
                                >
                                  {traveler.vaccinationCard ? (
                                    <span className="text-emerald-600 flex items-center gap-1">
                                      <CheckCircle className="w-3 h-3" />
                                      {traveler.vaccinationCard.name.slice(0, 15)}...
                                    </span>
                                  ) : (
                                    <span className="flex items-center gap-1">
                                      <Upload className="w-3 h-3" />
                                      Upload PDF/Image
                                    </span>
                                  )}
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </ScrollArea>
                </div>
              )}

              {/* Step 2: Booking Details */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Travel Date</Label>
                      <Input
                        type="date"
                        value={bookingData.travelDate}
                        onChange={(e) => setBookingData({ ...bookingData, travelDate: e.target.value })}
                        className="input-modern h-11 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Room Type</Label>
                      <Select
                        value={bookingData.roomType}
                        onValueChange={(v) => setBookingData({ ...bookingData, roomType: v })}
                      >
                        <SelectTrigger className="h-11 mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="single">Single (+30%)</SelectItem>
                          <SelectItem value="double">Double (Standard)</SelectItem>
                          <SelectItem value="triple">Triple (-15%)</SelectItem>
                          <SelectItem value="quad">Quad (-25%)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Contact Phone *</Label>
                      <Input
                        type="tel"
                        value={bookingData.contactPhone}
                        onChange={(e) => setBookingData({ ...bookingData, contactPhone: e.target.value })}
                        placeholder="+966 50 XXX XXXX"
                        className="input-modern h-11 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Contact Email *</Label>
                      <Input
                        type="email"
                        value={bookingData.contactEmail}
                        onChange={(e) => setBookingData({ ...bookingData, contactEmail: e.target.value })}
                        className="input-modern h-11 mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-muted-foreground">Special Requests</Label>
                    <Textarea
                      value={bookingData.specialRequests}
                      onChange={(e) => setBookingData({ ...bookingData, specialRequests: e.target.value })}
                      placeholder="Any special requirements..."
                      className="input-modern mt-1"
                      rows={3}
                    />
                  </div>

                  <div className="card-modern p-4 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-3">Package Includes</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {pkg.inclusions.slice(0, 6).map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="card-modern p-5 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-4">Booking Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Package</span>
                        <span className="font-medium text-gray-900">{pkg.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="font-medium text-gray-900">{pkg.duration} Days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Travel Date</span>
                        <span className="font-medium text-gray-900">{new Date(bookingData.travelDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Travelers</span>
                        <span className="font-medium text-gray-900">{travelers.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Room Type</span>
                        <span className="font-medium text-gray-900">{bookingData.roomType.charAt(0).toUpperCase() + bookingData.roomType.slice(1)}</span>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Travelers:</p>
                      {travelers.map((t, index) => (
                        <p key={index} className="text-sm text-muted-foreground">
                          {index + 1}. {t.firstName} {t.lastName} ({t.relationship})
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5">
                    <h4 className="font-semibold text-gray-900 mb-3">Payment Details</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Base Price ({travelers.length} traveler(s))</span>
                        <span className="font-medium">{(pkg.price * travelers.length).toLocaleString()} MUR</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Room Adjustment</span>
                        <span className="font-medium">{bookingData.roomType === 'double' ? 'No change' : `${bookingData.roomType === 'single' ? '+' : ''}${Math.round((roomTypePrices[bookingData.roomType] - 1) * 100)}%`}</span>
                      </div>
                      <Separator className="my-3" />
                      <div className="flex justify-between text-lg font-bold text-emerald-700">
                        <span>Total Amount</span>
                        <span>{calculateTotal().toLocaleString()} MUR</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-sm text-amber-800 text-center">
                      <strong>Note:</strong> Payment will be collected separately. Our team will contact you within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex justify-between pt-6 mt-6 border-t">
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  disabled={step === 1}
                  className="rounded-xl h-11 px-6"
                >
                  Back
                </Button>
                {step < 3 ? (
                  <Button
                    className="btn-modern rounded-xl h-11 px-8"
                    onClick={() => setStep(step + 1)}
                  >
                    Continue
                  </Button>
                ) : (
                  <Button
                    className="btn-modern rounded-xl h-11 px-8"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

// Modern Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Ahmed Al-Rahman',
      location: 'Dubai, UAE',
      rating: 5,
      comment: 'Sahlaway made our Umrah journey truly memorable. The hotels were excellent and every detail was taken care of.',
      avatar: 'A',
    },
    {
      name: 'Fatima Hassan',
      location: 'London, UK',
      rating: 5,
      comment: 'The premium package exceeded all expectations. Haram view rooms and exceptional service throughout.',
      avatar: 'F',
    },
    {
      name: 'Mohammed Abdullah',
      location: 'Cairo, Egypt',
      rating: 5,
      comment: 'For the price, the economy package offered great value. Perfect for budget-conscious pilgrims.',
      avatar: 'M',
    },
    {
      name: 'Aisha Khan',
      location: 'Karachi, Pakistan',
      rating: 5,
      comment: 'Traveling with kids was made so easy. The family package had thoughtful touches for children.',
      avatar: 'A',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="badge-modern mb-4">Testimonials</div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            What Our Pilgrims
            <br />
            <span className="text-gradient-modern">Say About Us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hear from the thousands of blessed pilgrims who have trusted Sahlaway 
            for their sacred journey.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-modern p-6 rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                &ldquo;{testimonial.comment}&rdquo;
              </p>
              <Separator className="mb-4" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Modern Contact Section
function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: 'Message Sent!',
      description: 'We will get back to you within 24 hours.',
    });

    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 hero-gradient opacity-50" />
      <div className="blob blob-primary w-96 h-96 -top-48 -right-48" />
      <div className="blob blob-accent w-80 h-80 -bottom-40 -left-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Contact Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Let&apos;s Plan Your
              <br />
              <span className="text-gradient-gold">Sacred Journey</span>
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Have questions or need assistance? Our dedicated team is here to help you 
              every step of the way.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-white/50">Call Us</p>
                  <p className="font-semibold text-white">+966 12 345 6789</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Mail className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-white/50">Email Us</p>
                  <p className="font-semibold text-white">info@sahlaway.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-white/50">Visit Us</p>
                  <p className="font-semibold text-white">Jeddah, Saudi Arabia</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-8">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-gray-700">Full Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="input-modern h-12 mt-1"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-700">Email</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="input-modern h-12 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label className="text-gray-700">Phone</Label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+966 50 XXX XXXX"
                    className="input-modern h-12 mt-1"
                  />
                </div>
              </div>
              <div>
                <Label className="text-gray-700">Message</Label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="input-modern mt-1"
                  rows={4}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full btn-modern h-12 rounded-xl font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Modern Footer
function Footer() {
  return (
    <footer className="bg-gray-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Sahlaway</h3>
              <p className="text-emerald-400 text-xs">Book Smart. Travel Easy.</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Sahlaway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export default function Home() {
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  return (
    <AuthProvider>
      {showAdminPanel ? (
        <AdminPanel onClose={() => setShowAdminPanel(false)} />
      ) : (
        <div className="min-h-screen">
          <Header onOpenAdmin={() => setShowAdminPanel(true)} />
          <main>
            <HeroSection />
            <FeaturesSection />
            <PackagesSection />
            <TestimonialsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      )}
    </AuthProvider>
  );
}
