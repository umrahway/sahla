'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Users,
  Package,
  TrendingUp,
  Clock,
  CheckCircle,
  Search,
  Eye,
  Edit,
  Plus,
  DollarSign,
  BarChart3,
  Shield,
  UserPlus,
  FileText,
  Download,
  RefreshCw,
  X,
  FileCheck,
  FileX,
  ExternalLink,
  Calendar,
  AlertCircle,
  Upload,
  Loader2,
  Monitor,
  Image as ImageIcon,
  Star,
  Phone,
  Mail,
  MapPin,
  Save,
  Trash2,
  Globe,
  UserCog,
  Ban,
  UserX,
  Key
} from 'lucide-react';

interface AdminStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  totalRevenue: number;
  paidRevenue: number;
  totalCustomers: number;
  totalPackages: number;
  activePackages: number;
}

interface AdminBooking {
  id: string;
  referenceNumber: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  paidAmount: number;
  travelDate: string;
  returnDate: string;
  roomType: string;
  contactPhone: string;
  contactEmail: string;
  notes: string | null;
  createdAt: string;
  user: { id: string; name: string | null; email: string; phone: string | null };
  package: { id: string; name: string; duration: number };
  travelers: Array<{ id: string; firstName: string; lastName: string; gender: string }>;
  payments: Array<{ id: string; amount: number; paymentMethod: string; status: string; createdAt: string }>;
  travelerCount: number;
}

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  nationality: string | null;
  role: string;
  isActive: boolean;
  isBanned: boolean;
  bannedAt: string | null;
  banReason: string | null;
  lastLogin: string | null;
  createdAt: string;
  _count: { bookings: number };
}

interface AdminPackage {
  id: string;
  name: string;
  duration: number;
  price: number;
  availableSeats: number;
  bookedSeats: number;
  isActive: boolean;
  featured: boolean;
  makkahHotel: { name: string } | null;
  bookingCount: number;
}

export function AdminPanel({ onClose }: { onClose: () => void }) {
  const { user, isManager, isAdmin, isMounted, isLoading } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isDashboardLoading, setIsDashboardLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    if (!user || !isManager) return;
    setIsDashboardLoading(true);
    setDashboardError(null);
    try {
      const response = await fetch(`/api/admin/dashboard?userId=${user.id}`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch dashboard');
      }
      const data = await response.json();
      setStats(data.stats);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load dashboard';
      setDashboardError(errorMessage);
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsDashboardLoading(false);
  }, [user, isManager, toast]);

  useEffect(() => {
    fetchDashboardData();
     
  }, [fetchDashboardData]);

  // Show loading state while auth is being validated
  if (isLoading || !isMounted) {
    return (
      <div className="fixed inset-0 z-[100] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!user || !isManager) {
    return (
      <div className="fixed inset-0 z-[100] bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-gray-500 mb-4">Admin access required</p>
            <Button onClick={onClose}>Go Back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Bookings', value: stats?.totalBookings || 0, icon: Package, color: 'from-blue-500 to-blue-600' },
    { label: 'Pending', value: stats?.pendingBookings || 0, icon: Clock, color: 'from-amber-500 to-amber-600' },
    { label: 'Confirmed', value: stats?.confirmedBookings || 0, icon: CheckCircle, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Revenue', value: `${(stats?.paidRevenue || 0).toLocaleString()} MUR`, icon: DollarSign, color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
                <p className="text-xs text-gray-500">Sahlaway Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-emerald-100 text-emerald-700">
                <Shield className="w-3 h-3 mr-1" />
                {user.role}
              </Badge>
              <Button variant="outline" size="sm" onClick={onClose}>
                <X className="w-4 h-4 mr-2" />
                Exit
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white border rounded-xl p-1 mb-6 flex-wrap h-auto gap-1">
            <TabsTrigger value="dashboard" className="rounded-lg data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              <BarChart3 className="w-4 h-4 mr-2" />Dashboard
            </TabsTrigger>
            <TabsTrigger value="bookings" className="rounded-lg data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              <Package className="w-4 h-4 mr-2" />Bookings
            </TabsTrigger>
            <TabsTrigger value="customers" className="rounded-lg data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              <Users className="w-4 h-4 mr-2" />Customers
            </TabsTrigger>
            <TabsTrigger value="packages" className="rounded-lg data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              <FileText className="w-4 h-4 mr-2" />Packages
            </TabsTrigger>
            {isAdmin && (
              <TabsTrigger value="users" className="rounded-lg data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
                <UserCog className="w-4 h-4 mr-2" />Users
              </TabsTrigger>
            )}
            {isAdmin && (
              <TabsTrigger value="frontend" className="rounded-lg data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
                <Monitor className="w-4 h-4 mr-2" />Frontend
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="dashboard">
            {isDashboardLoading ? (
              <div className="flex justify-center py-12">
                <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : dashboardError ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
                  <Button variant="outline" size="sm" onClick={fetchDashboardData}>
                    <RefreshCw className="w-4 h-4 mr-2" />Retry
                  </Button>
                </div>
                <Card className="border-red-200 bg-red-50">
                  <CardContent className="p-8 text-center">
                    <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-red-700 mb-2">Failed to Load Dashboard</h3>
                    <p className="text-red-600 mb-4">{dashboardError}</p>
                    <p className="text-sm text-gray-500">Please check your connection and try again.</p>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
                  <Button variant="outline" size="sm" onClick={fetchDashboardData}>
                    <RefreshCw className="w-4 h-4 mr-2" />Refresh
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {statCards.map((stat, i) => (
                    <Card key={i} className="card-modern">
                      <CardContent className="p-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                          <stat.icon className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card>
                  <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <Button variant="outline" className="h-auto py-4 flex-col gap-2" onClick={() => setActiveTab('bookings')}>
                        <Package className="w-6 h-6 text-emerald-600" /><span>View Bookings</span>
                      </Button>
                      <Button variant="outline" className="h-auto py-4 flex-col gap-2" onClick={() => setActiveTab('customers')}>
                        <UserPlus className="w-6 h-6 text-blue-600" /><span>View Customers</span>
                      </Button>
                      <Button variant="outline" className="h-auto py-4 flex-col gap-2" onClick={() => {
                        setActiveTab('packages');
                        toast({ title: 'Coming Soon', description: 'Package creation form is under development' });
                      }}>
                        <FileText className="w-6 h-6 text-purple-600" /><span>Add Package</span>
                      </Button>
                      <Button variant="outline" className="h-auto py-4 flex-col gap-2" onClick={() => {
                        toast({ title: 'Export', description: 'Export functionality coming soon' });
                      }}>
                        <Download className="w-6 h-6 text-amber-600" /><span>Export</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings">
            <BookingsTab />
          </TabsContent>
          <TabsContent value="customers">
            <CustomersTab />
          </TabsContent>
          <TabsContent value="packages">
            <PackagesTab />
          </TabsContent>
          {isAdmin && (
            <TabsContent value="users">
              <UsersTab />
            </TabsContent>
          )}
          {isAdmin && (
            <TabsContent value="frontend">
              <FrontendTab />
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}

function BookingsTab() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<AdminBooking | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editNotes, setEditNotes] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');

  const fetchBookings = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        adminId: user.id,
        status: statusFilter,
        ...(searchQuery && { search: searchQuery })
      });
      const res = await fetch(`/api/admin/bookings?${params}`);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to fetch bookings');
      }
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load bookings';
      setError(errorMessage);
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsLoading(false);
  }, [user, statusFilter, searchQuery, toast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showDetailsModal) {
        setShowDetailsModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showDetailsModal]);

  const updateStatus = async (id: string, status: string) => {
    if (!user || isUpdating) return;
    setIsUpdating(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, bookingId: id, updateData: { status } }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update');
      }
      toast({ title: 'Updated', description: `Booking ${status.toLowerCase()}` });
      setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
      if (selectedBooking?.id === id) {
        setSelectedBooking({ ...selectedBooking, status });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update booking';
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsUpdating(false);
  };

  const updateNotes = async (id: string, notes: string) => {
    if (!user || isUpdating) return;
    setIsUpdating(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, bookingId: id, updateData: { notes } }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update notes');
      }
      toast({ title: 'Notes Saved', description: 'Admin notes have been updated' });
      if (selectedBooking?.id === id) {
        setSelectedBooking({ ...selectedBooking, notes });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save notes';
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsUpdating(false);
  };

  const addPayment = async () => {
    if (!user || !selectedBooking || isUpdating) return;
    const amount = parseFloat(paymentAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please enter a valid payment amount' });
      return;
    }
    setIsUpdating(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminId: user.id,
          bookingId: selectedBooking.id,
          payment: { amount, method: paymentMethod }
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to record payment');
      }
      const data = await res.json();
      toast({ title: 'Payment Recorded', description: `${amount.toLocaleString()} MUR has been recorded` });
      fetchBookings();
      setSelectedBooking(prev => prev ? {
        ...prev,
        paidAmount: data.booking.paidAmount,
        paymentStatus: data.booking.paymentStatus,
        payments: [...(prev.payments || []), data.payment]
      } : null);
      setShowPaymentForm(false);
      setPaymentAmount('');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to record payment';
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsUpdating(false);
  };

  const getStatusStyle = (s: string) => {
    switch (s) {
      case 'CONFIRMED': return 'bg-emerald-100 text-emerald-700';
      case 'PENDING': return 'bg-amber-100 text-amber-700';
      case 'CANCELLED': return 'bg-red-100 text-red-700';
      case 'COMPLETED': return 'bg-blue-100 text-blue-700';
      case 'PAID': return 'bg-green-100 text-green-700';
      case 'UNPAID': return 'bg-gray-100 text-gray-700';
      case 'PARTIAL': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const openBookingDetails = (booking: AdminBooking) => {
    setSelectedBooking(booking);
    setEditNotes(booking.notes || '');
    setShowDetailsModal(true);
    setShowPaymentForm(false);
    setPaymentAmount('');
  };

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Bookings</h2>
          <Button variant="outline" size="sm" onClick={fetchBookings}>
            <RefreshCw className="w-4 h-4 mr-2" />Retry
          </Button>
        </div>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-700 mb-2">Failed to Load Bookings</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <p className="text-sm text-gray-500">Please check your connection and try again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Bookings</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchBookings}>
            <RefreshCw className="w-4 h-4 mr-2" />Refresh
          </Button>
        </div>
      </div>
      
      {/* Search and Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by reference, name, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            onKeyDown={(e) => e.key === 'Enter' && fetchBookings()}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {bookings.length === 0 ? (
        <Card className="border-gray-200">
          <CardContent className="p-8 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Bookings Found</h3>
            <p className="text-gray-500">No bookings match the current filter.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {bookings.map(b => (
            <Card key={b.id} className="card-modern">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-semibold">{b.referenceNumber}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusStyle(b.status)}`}>{b.status}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusStyle(b.paymentStatus)}`}>{b.paymentStatus}</span>
                    </div>
                    <p className="text-sm text-gray-500">{b.user.name || b.user.email} • {b.package.name}</p>
                    <p className="text-sm"><span className="text-gray-500">Amount:</span> <span className="font-semibold text-emerald-600">{b.totalAmount.toLocaleString()} MUR</span></p>
                  </div>
                  <div className="flex gap-2">
                    {b.status === 'PENDING' && (
                      <Button size="sm" className="btn-modern" onClick={() => updateStatus(b.id, 'CONFIRMED')}>Confirm</Button>
                    )}
                    <Button variant="outline" size="sm" onClick={() => openBookingDetails(b)}><Eye className="w-4 h-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Booking Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4" onClick={() => setShowDetailsModal(false)}>
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Booking Details
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowDetailsModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {/* Reference & Status */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Reference Number</p>
                  <p className="font-mono font-bold text-lg">{selectedBooking.referenceNumber}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(selectedBooking.status)}`}>
                    {selectedBooking.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(selectedBooking.paymentStatus)}`}>
                    {selectedBooking.paymentStatus}
                  </span>
                </div>
              </div>

              <Separator />

              {/* Customer Info */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" /> Customer Information
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Name</p>
                    <p className="font-medium">{selectedBooking.user.name || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Email</p>
                    <p className="font-medium">{selectedBooking.user.email}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Phone</p>
                    <p className="font-medium">{selectedBooking.user.phone || selectedBooking.contactPhone}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Contact Email</p>
                    <p className="font-medium">{selectedBooking.contactEmail}</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Package Info */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Package className="w-4 h-4" /> Package Information
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Package Name</p>
                    <p className="font-medium">{selectedBooking.package.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Duration</p>
                    <p className="font-medium">{selectedBooking.package.duration} Days</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Travel Date</p>
                    <p className="font-medium">{new Date(selectedBooking.travelDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Return Date</p>
                    <p className="font-medium">{new Date(selectedBooking.returnDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Room Type</p>
                    <p className="font-medium capitalize">{selectedBooking.roomType}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Number of Travelers</p>
                    <p className="font-medium">{selectedBooking.travelerCount || selectedBooking.travelers?.length || 0}</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Travelers */}
              {selectedBooking.travelers && selectedBooking.travelers.length > 0 && (
                <>
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" /> Travelers ({selectedBooking.travelers.length})
                    </h4>
                    <div className="space-y-2">
                      {selectedBooking.travelers.map((t, i) => (
                        <div key={t.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{i + 1}. {t.firstName} {t.lastName}</p>
                              <p className="text-sm text-gray-500 capitalize">{t.gender}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              {/* Payment Info */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> Payment Information
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Total Amount</p>
                    <p className="font-bold text-emerald-600 text-lg">{selectedBooking.totalAmount.toLocaleString()} MUR</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Paid Amount</p>
                    <p className="font-bold text-green-600 text-lg">{selectedBooking.paidAmount?.toLocaleString() || 0} MUR</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Balance Due</p>
                    <p className="font-bold text-red-600 text-lg">{(selectedBooking.totalAmount - (selectedBooking.paidAmount || 0)).toLocaleString()} MUR</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Payment Status</p>
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusStyle(selectedBooking.paymentStatus)}`}>
                      {selectedBooking.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payments History */}
              {selectedBooking.payments && selectedBooking.payments.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" /> Payment History
                    </h4>
                    <div className="space-y-2">
                      {selectedBooking.payments.map(p => (
                        <div key={p.id} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="font-medium">{p.amount.toLocaleString()} MUR</p>
                            <p className="text-sm text-gray-500 capitalize">{p.paymentMethod.replace('_', ' ')}</p>
                          </div>
                          <div className="text-right">
                            <span className={`px-2 py-1 rounded-full text-xs ${getStatusStyle(p.status)}`}>
                              {p.status}
                            </span>
                            <p className="text-xs text-gray-400 mt-1">{new Date(p.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Notes - Editable */}
              <Separator />
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Admin Notes
                </h4>
                <Textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Add notes about this booking..."
                  rows={3}
                  className="mb-2"
                />
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => updateNotes(selectedBooking.id, editNotes)}
                  disabled={isUpdating}
                >
                  {isUpdating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save Notes
                </Button>
              </div>

              {/* Record Payment */}
              {selectedBooking.paymentStatus !== 'PAID' && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" /> Record Payment
                    </h4>
                    {showPaymentForm ? (
                      <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label className="text-sm text-gray-500">Amount (MUR)</Label>
                            <Input
                              type="number"
                              value={paymentAmount}
                              onChange={(e) => setPaymentAmount(e.target.value)}
                              placeholder="Enter amount"
                            />
                          </div>
                          <div>
                            <Label className="text-sm text-gray-500">Payment Method</Label>
                            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                                <SelectItem value="cash">Cash</SelectItem>
                                <SelectItem value="credit_card">Credit Card</SelectItem>
                                <SelectItem value="online">Online Payment</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            className="btn-modern" 
                            onClick={addPayment}
                            disabled={isUpdating}
                          >
                            {isUpdating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
                            Record Payment
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => {
                              setShowPaymentForm(false);
                              setPaymentAmount('');
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button 
                        variant="outline" 
                        onClick={() => setShowPaymentForm(true)}
                        className="w-full"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Payment
                      </Button>
                    )}
                  </div>
                </>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-2 pt-4">
                {selectedBooking.status === 'PENDING' && (
                  <Button 
                    className="btn-modern" 
                    onClick={() => updateStatus(selectedBooking.id, 'CONFIRMED')}
                    disabled={isUpdating}
                  >
                    {isUpdating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    Confirm Booking
                  </Button>
                )}
                {selectedBooking.status === 'CONFIRMED' && (
                  <Button 
                    className="btn-modern" 
                    onClick={() => updateStatus(selectedBooking.id, 'COMPLETED')}
                    disabled={isUpdating}
                  >
                    {isUpdating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    Mark Complete
                  </Button>
                )}
                {selectedBooking.status !== 'CANCELLED' && (
                  <Button 
                    variant="destructive" 
                    onClick={() => {
                      updateStatus(selectedBooking.id, 'CANCELLED');
                      setShowDetailsModal(false);
                    }}
                    disabled={isUpdating}
                  >
                    Cancel Booking
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function CustomersTab() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [customers, setCustomers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/users?adminId=${user.id}&role=CUSTOMER`);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to fetch customers');
      }
      const data = await res.json();
      setCustomers(data.users || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load customers';
      setError(errorMessage);
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsLoading(false);
  }, [user, toast]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Customers</h2>
          <Button variant="outline" size="sm" onClick={fetchCustomers}>
            <RefreshCw className="w-4 h-4 mr-2" />Retry
          </Button>
        </div>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-700 mb-2">Failed to Load Customers</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <p className="text-sm text-gray-500">Please check your connection and try again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Customers</h2>
        <Button variant="outline" size="sm" onClick={fetchCustomers}>
          <RefreshCw className="w-4 h-4 mr-2" />Refresh
        </Button>
      </div>
      {customers.length === 0 ? (
        <Card className="border-gray-200">
          <CardContent className="p-8 text-center">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Customers Found</h3>
            <p className="text-gray-500">No customers have registered yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {customers.map(c => (
            <Card key={c.id} className="card-modern">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-semibold">
                    {c.name?.charAt(0) || c.email.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold">{c.name || 'No Name'}</p>
                    <p className="text-sm text-gray-500">{c.email}</p>
                  </div>
                </div>
                <Separator className="mb-3" />
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><p className="text-gray-500">Phone</p><p className="font-medium">{c.phone || 'N/A'}</p></div>
                  <div><p className="text-gray-500">Bookings</p><p className="font-medium">{c._count.bookings}</p></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function PackagesTab() {
  const { user, isAdmin } = useAuth();
  const [packages, setPackages] = useState<AdminPackage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<AdminPackage | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  // Hotels for dropdown
  const [hotels, setHotels] = useState<Array<{ id: string; name: string; city: string }>>([]);
  
  // Form data
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: 7,
    price: 0,
    availableSeats: 50,
    startDate: '',
    endDate: '',
    makkahHotelId: '',
    madinahHotelId: '',
    isActive: true,
    featured: false,
  });

  const fetchPackages = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/packages?adminId=${user.id}`);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to fetch packages');
      }
      const data = await res.json();
      setPackages(Array.isArray(data) ? data : []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load packages';
      setError(errorMessage);
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsLoading(false);
  }, [user, toast]);

  const fetchHotels = useCallback(async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/admin/hotels?adminId=${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setHotels(data);
      }
    } catch (err) {
      console.error('Error fetching hotels:', err);
    }
  }, [user]);

  useEffect(() => {
    fetchPackages();
    fetchHotels();
  }, [fetchPackages, fetchHotels]);

  // Toggle active status using PATCH endpoint
  const toggleActive = async (id: string, isActive: boolean) => {
    if (!user || !isAdmin) return;
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, packageId: id, packageData: { isActive } }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update');
      }
      toast({ title: 'Updated', description: `Package ${isActive ? 'activated' : 'deactivated'}` });
      setPackages(packages.map(p => p.id === id ? { ...p, isActive } : p));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update package';
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
  };

  // Toggle featured status
  const toggleFeatured = async (id: string, featured: boolean) => {
    if (!user || !isAdmin) return;
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, packageId: id, packageData: { featured } }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update');
      }
      toast({ title: 'Updated', description: `Package ${featured ? 'featured' : 'unfeatured'}` });
      setPackages(packages.map(p => p.id === id ? { ...p, featured } : p));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update package';
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      duration: 7,
      price: 0,
      availableSeats: 50,
      startDate: '',
      endDate: '',
      makkahHotelId: '',
      madinahHotelId: '',
      isActive: true,
      featured: false,
    });
  };

  // Open add modal
  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  // Open edit modal
  const openEditModal = (pkg: AdminPackage) => {
    setSelectedPackage(pkg);
    // Get full package data from the list
    const fullPkg = packages.find(p => p.id === pkg.id);
    setFormData({
      name: pkg.name,
      description: '',
      duration: pkg.duration,
      price: pkg.price,
      availableSeats: pkg.availableSeats,
      startDate: '',
      endDate: '',
      makkahHotelId: fullPkg?.makkahHotel?.id || '',
      madinahHotelId: '',
      isActive: pkg.isActive,
      featured: pkg.featured,
    });
    setShowEditModal(true);
  };

  // Open delete confirm
  const openDeleteConfirm = (pkg: AdminPackage) => {
    setSelectedPackage(pkg);
    setShowDeleteConfirm(true);
  };

  // Handle add package
  const handleAddPackage = async () => {
    if (!user) return;
    if (!formData.name || !formData.price || !formData.startDate || !formData.endDate) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please fill in all required fields' });
      return;
    }
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminId: user.id,
          packageData: {
            ...formData,
            images: [],
            itinerary: [],
            inclusions: [],
            exclusions: [],
          },
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to create package');
      }
      toast({ title: 'Success', description: 'Package created successfully' });
      setShowAddModal(false);
      resetForm();
      fetchPackages();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to create package' });
    }
    setIsSaving(false);
  };

  // Handle edit package
  const handleEditPackage = async () => {
    if (!user || !selectedPackage) return;
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminId: user.id,
          packageId: selectedPackage.id,
          packageData: {
            ...formData,
            startDate: formData.startDate || new Date().toISOString(),
            endDate: formData.endDate || new Date().toISOString(),
            images: [],
            itinerary: [],
            inclusions: [],
            exclusions: [],
          },
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update package');
      }
      toast({ title: 'Success', description: 'Package updated successfully' });
      setShowEditModal(false);
      setSelectedPackage(null);
      resetForm();
      fetchPackages();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to update package' });
    }
    setIsSaving(false);
  };

  // Handle delete package
  const handleDeletePackage = async () => {
    if (!user || !selectedPackage) return;
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/packages?adminId=${user.id}&packageId=${selectedPackage.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to delete package');
      }
      toast({ title: 'Success', description: 'Package deleted successfully' });
      setShowDeleteConfirm(false);
      setSelectedPackage(null);
      fetchPackages();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to delete package' });
    }
    setIsSaving(false);
  };

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Packages</h2>
          <Button variant="outline" size="sm" onClick={fetchPackages}>
            <RefreshCw className="w-4 h-4 mr-2" />Retry
          </Button>
        </div>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-700 mb-2">Failed to Load Packages</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <p className="text-sm text-gray-500">Please check your connection and try again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Packages</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchPackages}>
            <RefreshCw className="w-4 h-4 mr-2" />Refresh
          </Button>
          {isAdmin && (
            <Button className="btn-modern" onClick={openAddModal}>
              <Plus className="w-4 h-4 mr-2" />Add Package
            </Button>
          )}
        </div>
      </div>
      
      {packages.length === 0 ? (
        <Card className="border-gray-200">
          <CardContent className="p-8 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Packages Found</h3>
            <p className="text-gray-500 mb-4">Get started by creating your first package.</p>
            {isAdmin && (
              <Button className="btn-modern" onClick={openAddModal}>
                <Plus className="w-4 h-4 mr-2" />Add Package
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {packages.map(p => (
            <Card key={p.id} className={`card-modern ${!p.isActive ? 'opacity-60' : ''}`}>
              <CardContent className="p-4">
                <div className="flex justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{p.name}</h3>
                      {p.featured && (
                        <Badge className="bg-amber-100 text-amber-700">
                          <Star className="w-3 h-3 mr-1" />Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{p.duration} Days</p>
                  </div>
                  <Badge className={p.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100'}>
                    {p.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-sm mb-3">
                  <div><p className="text-gray-500">Price</p><p className="font-semibold text-emerald-600">{p.price.toLocaleString()} MUR</p></div>
                  <div><p className="text-gray-500">Seats</p><p>{p.availableSeats - p.bookedSeats}/{p.availableSeats}</p></div>
                  <div><p className="text-gray-500">Bookings</p><p>{p.bookingCount}</p></div>
                </div>
                
                {p.makkahHotel && (
                  <div className="text-xs text-gray-500 mb-3">
                    <MapPin className="w-3 h-3 inline mr-1" />
                    Makkah: {p.makkahHotel.name}
                  </div>
                )}
                
                {isAdmin && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => openEditModal(p)}
                    >
                      <Edit className="w-3 h-3 mr-1" />Edit
                    </Button>
                    <Button 
                      variant={p.isActive ? 'destructive' : 'default'} 
                      size="sm" 
                      onClick={() => toggleActive(p.id, !p.isActive)}
                    >
                      {p.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button 
                      variant={p.featured ? 'outline' : 'outline'} 
                      size="sm" 
                      onClick={() => toggleFeatured(p.id, !p.featured)}
                      className={p.featured ? 'text-amber-600 border-amber-300' : ''}
                    >
                      <Star className={`w-3 h-3 mr-1 ${p.featured ? 'fill-amber-500' : ''}`} />
                      {p.featured ? 'Unfeature' : 'Feature'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => openDeleteConfirm(p)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Package Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />Add New Package
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>Package Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Premium Umrah Package"
                  />
                </div>
                <div className="col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Package description..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Duration (Days) *</Label>
                  <Input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 7 })}
                    min={1}
                  />
                </div>
                <div>
                  <Label>Price (MUR) *</Label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    min={0}
                  />
                </div>
                <div>
                  <Label>Available Seats *</Label>
                  <Input
                    type="number"
                    value={formData.availableSeats}
                    onChange={(e) => setFormData({ ...formData, availableSeats: parseInt(e.target.value) || 50 })}
                    min={1}
                  />
                </div>
                <div>
                  <Label>Start Date *</Label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>End Date *</Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Makkah Hotel</Label>
                  <Select value={formData.makkahHotelId} onValueChange={(v) => setFormData({ ...formData, makkahHotelId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select hotel" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None</SelectItem>
                      {hotels.filter(h => h.city === 'MAKKAH').map(h => (
                        <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Madinah Hotel</Label>
                  <Select value={formData.madinahHotelId} onValueChange={(v) => setFormData({ ...formData, madinahHotelId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select hotel" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None</SelectItem>
                      {hotels.filter(h => h.city === 'MADINAH').map(h => (
                        <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="addIsActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="addIsActive">Active</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="addFeatured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="addFeatured">Featured</Label>
                </div>
              </div>
              
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button className="flex-1 btn-modern" onClick={handleAddPackage} disabled={isSaving}>
                  {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                  Create Package
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit Package Modal */}
      {showEditModal && selectedPackage && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Edit className="w-5 h-5" />Edit Package
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => { setShowEditModal(false); setSelectedPackage(null); }}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>Package Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Premium Umrah Package"
                  />
                </div>
                <div className="col-span-2">
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Package description..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Duration (Days) *</Label>
                  <Input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 7 })}
                    min={1}
                  />
                </div>
                <div>
                  <Label>Price (MUR) *</Label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    min={0}
                  />
                </div>
                <div>
                  <Label>Available Seats *</Label>
                  <Input
                    type="number"
                    value={formData.availableSeats}
                    onChange={(e) => setFormData({ ...formData, availableSeats: parseInt(e.target.value) || 50 })}
                    min={1}
                  />
                </div>
                <div>
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Makkah Hotel</Label>
                  <Select value={formData.makkahHotelId} onValueChange={(v) => setFormData({ ...formData, makkahHotelId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select hotel" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None</SelectItem>
                      {hotels.filter(h => h.city === 'MAKKAH').map(h => (
                        <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Madinah Hotel</Label>
                  <Select value={formData.madinahHotelId} onValueChange={(v) => setFormData({ ...formData, madinahHotelId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select hotel" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None</SelectItem>
                      {hotels.filter(h => h.city === 'MADINAH').map(h => (
                        <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="editIsActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="editIsActive">Active</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="editFeatured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="editFeatured">Featured</Label>
                </div>
              </div>
              
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" className="flex-1" onClick={() => { setShowEditModal(false); setSelectedPackage(null); }}>Cancel</Button>
                <Button className="flex-1 btn-modern" onClick={handleEditPackage} disabled={isSaving}>
                  {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedPackage && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <Trash2 className="w-5 h-5" />Delete Package
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => { setShowDeleteConfirm(false); setSelectedPackage(null); }}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-gray-600">
                Are you sure you want to delete <strong>{selectedPackage.name}</strong>?
              </p>
              {selectedPackage.bookingCount > 0 ? (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-700">
                    <AlertCircle className="w-4 h-4 inline mr-1" />
                    This package has {selectedPackage.bookingCount} booking(s). It will be deactivated instead of deleted.
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-500">This action cannot be undone.</p>
              )}
              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => { setShowDeleteConfirm(false); setSelectedPackage(null); }}>Cancel</Button>
                <Button 
                  variant="destructive" 
                  className="flex-1" 
                  onClick={handleDeletePackage} 
                  disabled={isSaving}
                >
                  {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Trash2 className="w-4 h-4 mr-2" />}
                  {selectedPackage.bookingCount > 0 ? 'Deactivate' : 'Delete'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Frontend Tab - Site Content Management
interface SiteContent {
  hero?: {
    title: string;
    subtitle: string;
    backgroundImage: string;
    ctaText: string;
    ctaLink: string;
  };
  features?: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  testimonials?: Array<{
    name: string;
    location: string;
    rating: number;
    text: string;
    avatar: string;
  }>;
  footer?: {
    companyName: string;
    description: string;
    email: string;
    phone: string;
    address: string;
    socialLinks: {
      facebook: string;
      twitter: string;
      instagram: string;
      whatsapp: string;
    };
  };
}

const DEFAULT_HERO = {
  title: 'Your Sacred Journey Begins Here',
  subtitle: 'Book Smart. Travel Easy. Worship Peacefully. Premium Umrah packages with licensed operators, 24/7 support, and experienced guides.',
  backgroundImage: '/images/hero-bg-new.png',
  ctaText: 'Explore Packages',
  ctaLink: '#packages',
};

const DEFAULT_FEATURES = [
  { icon: 'Shield', title: 'Licensed Operators', description: 'All our partners are licensed by Saudi Ministry of Hajj & Umrah' },
  { icon: 'Clock', title: '24/7 Support', description: 'Round-the-clock assistance throughout your sacred journey' },
  { icon: 'Star', title: 'Best Price Guarantee', description: 'Competitive pricing with no hidden fees' },
  { icon: 'CheckCircle', title: 'Experienced Guides', description: 'Knowledgeable religious guides for meaningful experiences' },
];

const DEFAULT_TESTIMONIALS = [
  { name: 'Ahmed Hassan', location: 'Dubai, UAE', rating: 5, text: 'Exceptional service from start to finish. The team made our Umrah journey seamless and spiritually fulfilling.', avatar: '' },
  { name: 'Fatima Al-Rahman', location: 'London, UK', rating: 5, text: 'The attention to detail and care for elderly pilgrims was outstanding. Highly recommend Sahlaway!', avatar: '' },
  { name: 'Mohammed Yusuf', location: 'Cairo, Egypt', rating: 5, text: 'Professional service, excellent hotels near Haram. Will definitely book again for future trips.', avatar: '' },
];

const DEFAULT_FOOTER = {
  companyName: 'Sahlaway',
  description: 'Making your sacred journey memorable and hassle-free. Trusted by thousands of pilgrims worldwide.',
  email: 'info@sahlaway.com',
  phone: '+966 12 345 6789',
  address: 'Makkah, Saudi Arabia',
  socialLinks: {
    facebook: 'https://facebook.com/sahlaway',
    twitter: 'https://twitter.com/sahlaway',
    instagram: 'https://instagram.com/sahlaway',
    whatsapp: 'https://wa.me/966123456789',
  },
};

function FrontendTab() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  
  const [hero, setHero] = useState(DEFAULT_HERO);
  const [features, setFeatures] = useState(DEFAULT_FEATURES);
  const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
  const [footer, setFooter] = useState(DEFAULT_FOOTER);

  // Fetch site content
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/admin/site-content');
        if (res.ok) {
          const data = await res.json();
          if (data.content) {
            if (data.content.hero) setHero({ ...DEFAULT_HERO, ...data.content.hero });
            if (data.content.features) setFeatures(data.content.features);
            if (data.content.testimonials) setTestimonials(data.content.testimonials);
            if (data.content.footer) setFooter({ ...DEFAULT_FOOTER, ...data.content.footer });
          }
        }
      } catch (error) {
        console.error('Error fetching site content:', error);
      }
      setIsLoading(false);
    };
    fetchContent();
  }, []);

  // Save content
  const saveContent = async (section: string, content: unknown) => {
    if (!user) return;
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminId: user.id,
          section,
          content,
        }),
      });
      
      if (!res.ok) throw new Error('Failed to save');
      
      toast({ title: 'Saved', description: `${section} content updated successfully` });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save content' });
    }
    setIsSaving(false);
  };

  // Save all content
  const saveAllContent = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      // Save each section
      await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, section: 'hero', content: hero }),
      });
      await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, section: 'features', content: features }),
      });
      await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, section: 'testimonials', content: testimonials }),
      });
      await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, section: 'footer', content: footer }),
      });
      
      toast({ title: 'Saved', description: 'All frontend content saved successfully' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save content' });
    }
    setIsSaving(false);
  };

  // Add feature
  const addFeature = () => {
    setFeatures([...features, { icon: 'Star', title: 'New Feature', description: 'Feature description' }]);
  };

  // Remove feature
  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Update feature
  const updateFeature = (index: number, field: string, value: string) => {
    const updated = [...features];
    updated[index] = { ...updated[index], [field]: value };
    setFeatures(updated);
  };

  // Add testimonial
  const addTestimonial = () => {
    setTestimonials([...testimonials, { name: 'New Person', location: 'City, Country', rating: 5, text: 'Testimonial text', avatar: '' }]);
  };

  // Remove testimonial
  const removeTestimonial = (index: number) => {
    setTestimonials(testimonials.filter((_, i) => i !== index));
  };

  // Update testimonial
  const updateTestimonial = (index: number, field: string, value: string | number) => {
    const updated = [...testimonials];
    updated[index] = { ...updated[index], [field]: value };
    setTestimonials(updated);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Frontend Management</h2>
          <p className="text-sm text-gray-500">Customize website content and appearance</p>
        </div>
        <Button className="btn-modern" onClick={saveAllContent} disabled={isSaving}>
          {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
          Save All Changes
        </Button>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2 border-b pb-2">
        {[
          { id: 'hero', label: 'Hero Section', icon: ImageIcon },
          { id: 'features', label: 'Features', icon: Star },
          { id: 'testimonials', label: 'Testimonials', icon: Users },
          { id: 'footer', label: 'Footer', icon: Globe },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === tab.id
                ? 'bg-emerald-100 text-emerald-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Hero Section Editor */}
      {activeSection === 'hero' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Hero Section
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Main Title</Label>
              <Input
                value={hero.title}
                onChange={(e) => setHero({ ...hero, title: e.target.value })}
                placeholder="Your Sacred Journey Begins Here"
              />
            </div>
            <div>
              <Label>Subtitle</Label>
              <Textarea
                value={hero.subtitle}
                onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
                placeholder="Book Smart. Travel Easy. Worship Peacefully."
                rows={3}
              />
            </div>
            <div>
              <Label>Background Image URL</Label>
              <Input
                value={hero.backgroundImage}
                onChange={(e) => setHero({ ...hero, backgroundImage: e.target.value })}
                placeholder="/images/hero-bg.png"
              />
              {hero.backgroundImage && (
                <div className="mt-2 h-32 rounded-lg overflow-hidden bg-gray-100">
                  <img 
                    src={hero.backgroundImage} 
                    alt="Hero preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>CTA Button Text</Label>
                <Input
                  value={hero.ctaText}
                  onChange={(e) => setHero({ ...hero, ctaText: e.target.value })}
                  placeholder="Explore Packages"
                />
              </div>
              <div>
                <Label>CTA Link</Label>
                <Input
                  value={hero.ctaLink}
                  onChange={(e) => setHero({ ...hero, ctaLink: e.target.value })}
                  placeholder="#packages"
                />
              </div>
            </div>
            <Button onClick={() => saveContent('hero', hero)} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              Save Hero Section
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Features Editor */}
      {activeSection === 'features' && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5" />
                Features
              </CardTitle>
              <Button size="sm" onClick={addFeature}>
                <Plus className="w-4 h-4 mr-1" /> Add Feature
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Feature {index + 1}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeFeature(index)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label>Icon</Label>
                    <Select value={feature.icon} onValueChange={(v) => updateFeature(index, 'icon', v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Shield">Shield</SelectItem>
                        <SelectItem value="Clock">Clock</SelectItem>
                        <SelectItem value="Star">Star</SelectItem>
                        <SelectItem value="CheckCircle">Check Circle</SelectItem>
                        <SelectItem value="Users">Users</SelectItem>
                        <SelectItem value="Globe">Globe</SelectItem>
                        <SelectItem value="Phone">Phone</SelectItem>
                        <SelectItem value="Mail">Mail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Title</Label>
                    <Input
                      value={feature.title}
                      onChange={(e) => updateFeature(index, 'title', e.target.value)}
                    />
                  </div>
                  <div className="col-span-3">
                    <Label>Description</Label>
                    <Input
                      value={feature.description}
                      onChange={(e) => updateFeature(index, 'description', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <Button onClick={() => saveContent('features', features)} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              Save Features
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Testimonials Editor */}
      {activeSection === 'testimonials' && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Testimonials
              </CardTitle>
              <Button size="sm" onClick={addTestimonial}>
                <Plus className="w-4 h-4 mr-1" /> Add Testimonial
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{testimonial.name}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeTestimonial(index)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Name</Label>
                    <Input
                      value={testimonial.name}
                      onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input
                      value={testimonial.location}
                      onChange={(e) => updateTestimonial(index, 'location', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Rating (1-5)</Label>
                    <Select 
                      value={String(testimonial.rating)} 
                      onValueChange={(v) => updateTestimonial(index, 'rating', parseInt(v))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Stars</SelectItem>
                        <SelectItem value="4">4 Stars</SelectItem>
                        <SelectItem value="3">3 Stars</SelectItem>
                        <SelectItem value="2">2 Stars</SelectItem>
                        <SelectItem value="1">1 Star</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Avatar URL (optional)</Label>
                    <Input
                      value={testimonial.avatar}
                      onChange={(e) => updateTestimonial(index, 'avatar', e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="col-span-2">
                    <Label>Testimonial Text</Label>
                    <Textarea
                      value={testimonial.text}
                      onChange={(e) => updateTestimonial(index, 'text', e.target.value)}
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            ))}
            <Button onClick={() => saveContent('testimonials', testimonials)} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              Save Testimonials
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Footer Editor */}
      {activeSection === 'footer' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Footer Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Company Name</Label>
                <Input
                  value={footer.companyName}
                  onChange={(e) => setFooter({ ...footer, companyName: e.target.value })}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={footer.email}
                  onChange={(e) => setFooter({ ...footer, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  value={footer.phone}
                  onChange={(e) => setFooter({ ...footer, phone: e.target.value })}
                />
              </div>
              <div>
                <Label>Address</Label>
                <Input
                  value={footer.address}
                  onChange={(e) => setFooter({ ...footer, address: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={footer.description}
                onChange={(e) => setFooter({ ...footer, description: e.target.value })}
                rows={2}
              />
            </div>
            <div className="border-t pt-4">
              <h4 className="font-medium mb-3">Social Media Links</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Facebook</Label>
                  <Input
                    value={footer.socialLinks.facebook}
                    onChange={(e) => setFooter({
                      ...footer,
                      socialLinks: { ...footer.socialLinks, facebook: e.target.value }
                    })}
                    placeholder="https://facebook.com/..."
                  />
                </div>
                <div>
                  <Label>Twitter/X</Label>
                  <Input
                    value={footer.socialLinks.twitter}
                    onChange={(e) => setFooter({
                      ...footer,
                      socialLinks: { ...footer.socialLinks, twitter: e.target.value }
                    })}
                    placeholder="https://twitter.com/..."
                  />
                </div>
                <div>
                  <Label>Instagram</Label>
                  <Input
                    value={footer.socialLinks.instagram}
                    onChange={(e) => setFooter({
                      ...footer,
                      socialLinks: { ...footer.socialLinks, instagram: e.target.value }
                    })}
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div>
                  <Label>WhatsApp</Label>
                  <Input
                    value={footer.socialLinks.whatsapp}
                    onChange={(e) => setFooter({
                      ...footer,
                      socialLinks: { ...footer.socialLinks, whatsapp: e.target.value }
                    })}
                    placeholder="https://wa.me/..."
                  />
                </div>
              </div>
            </div>
            <Button onClick={() => saveContent('footer', footer)} disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              Save Footer Settings
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// User Management Tab for SuperAdmin
interface UserFormData {
  name: string;
  email: string;
  phone: string;
  nationality: string;
  role: string;
  password: string;
  isActive: boolean;
}

const USER_ROLES = [
  { value: 'CUSTOMER', label: 'Customer' },
  { value: 'VISA_AGENT', label: 'Visa Agent' },
  { value: 'TICKET_AGENT', label: 'Ticket Agent' },
  { value: 'GROUP_ORGANISER', label: 'Group Organiser' },
  { value: 'STAFF', label: 'Staff' },
  { value: 'MANAGER', label: 'Manager' },
  { value: 'ADMIN', label: 'Admin' },
];

function UsersTab() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showBanModal, setShowBanModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [banReason, setBanReason] = useState('');
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    email: '',
    phone: '',
    nationality: '',
    role: 'CUSTOMER',
    password: '',
    isActive: true,
  });

  const fetchUsers = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/users?adminId=${user.id}&role=${roleFilter}`);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to fetch users');
      }
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load users';
      setError(errorMessage);
      toast({ variant: 'destructive', title: 'Error', description: errorMessage });
    }
    setIsLoading(false);
  }, [user, roleFilter, toast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      nationality: '',
      role: 'CUSTOMER',
      password: '',
      isActive: true,
    });
  };

  const handleAddUser = async () => {
    if (!user) return;
    if (!formData.email || !formData.password) {
      toast({ variant: 'destructive', title: 'Error', description: 'Email and password are required' });
      return;
    }
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId: user.id, userData: formData }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to create user');
      }
      toast({ title: 'Success', description: 'User created successfully' });
      setShowAddModal(false);
      resetForm();
      fetchUsers();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to create user' });
    }
  };

  const handleEditUser = async () => {
    if (!user || !selectedUser) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          adminId: user.id, 
          userId: selectedUser.id, 
          userData: {
            name: formData.name,
            phone: formData.phone,
            nationality: formData.nationality,
            role: formData.role,
            isActive: formData.isActive,
            password: formData.password || undefined,
          }
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update user');
      }
      toast({ title: 'Success', description: 'User updated successfully' });
      setShowEditModal(false);
      setSelectedUser(null);
      resetForm();
      fetchUsers();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to update user' });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!user) return;
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/users?adminId=${user.id}&userId=${userId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to delete user');
      }
      toast({ title: 'Success', description: 'User deleted successfully' });
      fetchUsers();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to delete user' });
    }
  };

  const handleToggleActive = async (targetUser: AdminUser) => {
    if (!user) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          adminId: user.id, 
          userId: targetUser.id, 
          userData: { isActive: !targetUser.isActive }
        }),
      });
      if (!res.ok) throw new Error('Failed to update user');
      toast({ title: 'Success', description: `User ${!targetUser.isActive ? 'deactivated' : 'activated'}` });
      setUsers(users.map(u => u.id === targetUser.id ? { ...u, isActive: !u.isActive } : u));
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to update user status' });
    }
  };

  const handleBanUser = async () => {
    if (!user || !selectedUser) return;
    if (!banReason.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Ban reason is required' });
      return;
    }
    try {
      const res = await fetch('/api/admin/users/ban', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          adminId: user.id, 
          userId: selectedUser.id, 
          isBanned: !selectedUser.isBanned,
          banReason: !selectedUser.isBanned ? banReason : null,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to update ban status');
      }
      toast({ title: 'Success', description: `User ${!selectedUser.isBanned ? 'banned' : 'unbanned'} successfully` });
      setShowBanModal(false);
      setSelectedUser(null);
      setBanReason('');
      fetchUsers();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error', description: err instanceof Error ? err.message : 'Failed to update ban status' });
    }
  };

  const openEditModal = (targetUser: AdminUser) => {
    setSelectedUser(targetUser);
    setFormData({
      name: targetUser.name || '',
      email: targetUser.email,
      phone: targetUser.phone || '',
      nationality: targetUser.nationality || '',
      role: targetUser.role,
      password: '',
      isActive: targetUser.isActive,
    });
    setShowEditModal(true);
  };

  const openBanModal = (targetUser: AdminUser) => {
    setSelectedUser(targetUser);
    setBanReason(targetUser.banReason || '');
    setShowBanModal(true);
  };

  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-700';
      case 'MANAGER': return 'bg-purple-100 text-purple-700';
      case 'STAFF': return 'bg-blue-100 text-blue-700';
      case 'VISA_AGENT': return 'bg-amber-100 text-amber-700';
      case 'TICKET_AGENT': return 'bg-cyan-100 text-cyan-700';
      case 'GROUP_ORGANISER': return 'bg-pink-100 text-pink-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleLabel = (role: string) => {
    const found = USER_ROLES.find(r => r.value === role);
    return found ? found.label : role;
  };

  if (isLoading) return <div className="flex justify-center py-12"><div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">User Management</h2>
          <Button variant="outline" size="sm" onClick={fetchUsers}>
            <RefreshCw className="w-4 h-4 mr-2" />Retry
          </Button>
        </div>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-700 mb-2">Failed to Load Users</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <p className="text-sm text-gray-500">Please check your connection and try again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">User Management</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchUsers}>
            <RefreshCw className="w-4 h-4 mr-2" />Refresh
          </Button>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              {USER_ROLES.map(role => (
                <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="btn-modern" onClick={() => { resetForm(); setShowAddModal(true); }}>
            <Plus className="w-4 h-4 mr-2" />Add User
          </Button>
        </div>
      </div>

      {users.length === 0 ? (
        <Card className="border-gray-200">
          <CardContent className="p-8 text-center">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Users Found</h3>
            <p className="text-gray-500">No users match the current filter.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="bg-white rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">User</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Bookings</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Created</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map(u => (
                  <tr key={u.id} className={`hover:bg-gray-50 ${u.isBanned ? 'bg-red-50' : ''}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-semibold">
                          {u.name?.charAt(0) || u.email.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{u.name || 'No Name'}</p>
                          <p className="text-sm text-gray-500">{u.email}</p>
                          {u.isBanned && (
                            <p className="text-xs text-red-600">Banned: {u.banReason}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeStyle(u.role)}`}>
                        {getRoleLabel(u.role)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {u.isBanned ? (
                          <Badge className="bg-red-100 text-red-700">Banned</Badge>
                        ) : !u.isActive ? (
                          <Badge className="bg-gray-100 text-gray-700">Inactive</Badge>
                        ) : (
                          <Badge className="bg-emerald-100 text-emerald-700">Active</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{u._count.bookings}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => openEditModal(u)} title="Edit">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleToggleActive(u)} 
                          title={u.isActive ? 'Deactivate' : 'Activate'}
                        >
                          {u.isActive ? <UserX className="w-4 h-4 text-amber-600" /> : <UserPlus className="w-4 h-4 text-emerald-600" />}
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => openBanModal(u)} 
                          title={u.isBanned ? 'Unban' : 'Ban'}
                        >
                          <Ban className={`w-4 h-4 ${u.isBanned ? 'text-emerald-600' : 'text-red-600'}`} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleDeleteUser(u.id)} 
                          title="Delete"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Add New User</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <Label>Email *</Label>
                <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <Label>Password *</Label>
                <Input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div>
                <Label>Nationality</Label>
                <Input value={formData.nationality} onChange={(e) => setFormData({ ...formData, nationality: e.target.value })} />
              </div>
              <div>
                <Label>Role</Label>
                <Select value={formData.role} onValueChange={(v) => setFormData({ ...formData, role: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {USER_ROLES.map(role => (
                      <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="isActive" 
                  checked={formData.isActive} 
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded"
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button className="flex-1 btn-modern" onClick={handleAddUser}>Create User</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Edit User</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => { setShowEditModal(false); setSelectedUser(null); }}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" value={formData.email} disabled className="bg-gray-100" />
              </div>
              <div>
                <Label>New Password (leave blank to keep current)</Label>
                <Input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder="••••••••" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div>
                <Label>Nationality</Label>
                <Input value={formData.nationality} onChange={(e) => setFormData({ ...formData, nationality: e.target.value })} />
              </div>
              <div>
                <Label>Role</Label>
                <Select value={formData.role} onValueChange={(v) => setFormData({ ...formData, role: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {USER_ROLES.map(role => (
                      <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="editIsActive" 
                  checked={formData.isActive} 
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded"
                />
                <Label htmlFor="editIsActive">Active</Label>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => { setShowEditModal(false); setSelectedUser(null); }}>Cancel</Button>
                <Button className="flex-1 btn-modern" onClick={handleEditUser}>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Ban User Modal */}
      {showBanModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedUser.isBanned ? 'Unban User' : 'Ban User'}</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => { setShowBanModal(false); setSelectedUser(null); setBanReason(''); }}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                {selectedUser.isBanned 
                  ? `Are you sure you want to unban ${selectedUser.name || selectedUser.email}?`
                  : `Are you sure you want to ban ${selectedUser.name || selectedUser.email}?`}
              </p>
              {!selectedUser.isBanned && (
                <div>
                  <Label>Ban Reason *</Label>
                  <Textarea 
                    value={banReason} 
                    onChange={(e) => setBanReason(e.target.value)} 
                    placeholder="Enter reason for banning this user..."
                    rows={3}
                  />
                </div>
              )}
              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => { setShowBanModal(false); setSelectedUser(null); setBanReason(''); }}>Cancel</Button>
                <Button 
                  className={`flex-1 ${selectedUser.isBanned ? 'btn-modern' : 'bg-red-600 hover:bg-red-700 text-white'}`} 
                  onClick={handleBanUser}
                >
                  {selectedUser.isBanned ? 'Unban User' : 'Ban User'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
