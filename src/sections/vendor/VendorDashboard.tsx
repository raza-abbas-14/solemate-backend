import { useState } from 'react';
import { 
  Store, 
  LogOut, 
  Package, 
  TrendingUp, 
  Star, 
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  Eye,
  MapPin,
  Phone,
  Calendar,
  DollarSign,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import type { Order, OrderStatus, Vendor } from '@/types';
import { STATUS_LABELS, STATUS_COLORS } from '@/types';

interface VendorStore {
  vendor: Vendor;
  orders: Order[];
  selectedOrder: Order | null;
  filteredOrders: Order[];
  orderStats: {
    total: number;
    pending: number;
    inProduction: number;
    qualityCheck: number;
    shipped: number;
    delivered: number;
    revenue: number;
  };
  activeTab: 'all' | OrderStatus;
  setSelectedOrder: (order: Order | null) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setActiveTab: (tab: 'all' | OrderStatus) => void;
  logout: () => void;
}

interface VendorDashboardProps {
  vendorStore: VendorStore;
  onBack: () => void;
}

const statusOptions: OrderStatus[] = ['pending', 'confirmed', 'in-production', 'quality-check', 'shipped', 'delivered'];

export function VendorDashboard({ vendorStore, onBack }: VendorDashboardProps) {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [showOrderDetails, setShowOrderDetails] = useState(false);

  const handleStatusUpdate = (orderId: string, newStatus: OrderStatus) => {
    vendorStore.updateOrderStatus(orderId, newStatus);
    toast({
      title: "Status Updated",
      description: `Order status changed to ${STATUS_LABELS[newStatus]}.`,
    });
  };

  const handleLogout = () => {
    vendorStore.logout();
    onBack();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const filteredOrders = vendorStore.filteredOrders.filter(order => 
    searchQuery === '' || 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-slate-900">{vendorStore.vendor.businessName}</h1>
                <p className="text-sm text-slate-500">Vendor Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-green-700">Online</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total Orders</p>
                  <p className="text-2xl font-bold text-slate-900">{vendorStore.orderStats.total}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">In Production</p>
                  <p className="text-2xl font-bold text-slate-900">{vendorStore.orderStats.inProduction}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Delivered</p>
                  <p className="text-2xl font-bold text-slate-900">{vendorStore.orderStats.delivered}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Revenue</p>
                  <p className="text-2xl font-bold text-amber-600">
                    PKR {(vendorStore.orderStats.revenue / 1000).toFixed(0)}k
                  </p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Vendor Info Card */}
        <Card className="border-slate-200 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-xl font-bold">
                  {vendorStore.vendor.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{vendorStore.vendor.name}</p>
                  <p className="text-sm text-slate-500">{vendorStore.vendor.email}</p>
                </div>
              </div>
              <Separator orientation="vertical" className="h-12 hidden sm:block" />
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span className="font-semibold">{vendorStore.vendor.rating}</span>
                <span className="text-slate-500">rating</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="font-semibold">{vendorStore.vendor.completedOrders}</span>
                <span className="text-slate-500">orders completed</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-slate-400" />
                <span className="text-slate-600">{vendorStore.vendor.phone}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders Section */}
        <Card className="border-slate-200">
          <CardHeader className="pb-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <CardTitle>Orders</CardTitle>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Status Tabs */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                { key: 'all', label: 'All Orders', count: vendorStore.orderStats.total },
                { key: 'pending', label: 'Pending', count: vendorStore.orderStats.pending },
                { key: 'in-production', label: 'In Production', count: vendorStore.orderStats.inProduction },
                { key: 'quality-check', label: 'Quality Check', count: vendorStore.orderStats.qualityCheck },
                { key: 'shipped', label: 'Shipped', count: vendorStore.orderStats.shipped },
                { key: 'delivered', label: 'Delivered', count: vendorStore.orderStats.delivered },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => vendorStore.setActiveTab(tab.key as 'all' | OrderStatus)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    vendorStore.activeTab === tab.key
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 px-1.5 py-0.5 rounded text-xs ${
                    vendorStore.activeTab === tab.key ? 'bg-white/20' : 'bg-slate-200'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Order ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Design</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm">{order.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-slate-900">{order.customer.name}</p>
                          <p className="text-sm text-slate-500">{order.customer.phone}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          {order.design.generatedImage && (
                            <img 
                              src={order.design.generatedImage}
                              alt="Design"
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          )}
                          <div>
                            <p className="text-sm font-medium capitalize">{order.design.silhouette.replace('-', ' ')}</p>
                            <p className="text-xs text-slate-500">Size: {order.size}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-slate-600">{formatDate(order.createdAt)}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium text-slate-900">
                          PKR {order.price.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className={`${STATUS_COLORS[order.status]} text-white`}>
                          {STATUS_LABELS[order.status]}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            vendorStore.setSelectedOrder(order);
                            setShowOrderDetails(true);
                          }}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No orders found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Order Details Dialog */}
      <Dialog open={showOrderDetails} onOpenChange={setShowOrderDetails}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {vendorStore.selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>Order Details - {vendorStore.selectedOrder.id}</span>
                  <Badge className={`${STATUS_COLORS[vendorStore.selectedOrder.status]} text-white`}>
                    {STATUS_LABELS[vendorStore.selectedOrder.status]}
                  </Badge>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Design Preview */}
                <div className="grid md:grid-cols-2 gap-6">
                  {vendorStore.selectedOrder.design.generatedImage && (
                    <div className="rounded-xl overflow-hidden">
                      <img 
                        src={vendorStore.selectedOrder.design.generatedImage}
                        alt="AI Generated Design"
                        className="w-full h-auto"
                      />
                    </div>
                  )}

                  {/* Design Recipe */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900">Design Recipe</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-slate-500">Silhouette</p>
                        <p className="font-medium capitalize">{vendorStore.selectedOrder.design.silhouette.replace('-', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Material</p>
                        <p className="font-medium capitalize">{vendorStore.selectedOrder.design.material.replace('-', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Base Color</p>
                        <p className="font-medium capitalize">{vendorStore.selectedOrder.design.baseColor}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Trim Color</p>
                        <p className="font-medium capitalize">{vendorStore.selectedOrder.design.trimColor}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Pattern</p>
                        <p className="font-medium capitalize">{vendorStore.selectedOrder.design.pattern}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Hardware</p>
                        <p className="font-medium capitalize">{vendorStore.selectedOrder.design.hardware.replace('-', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Size</p>
                        <p className="font-medium">EU {vendorStore.selectedOrder.size}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Quantity</p>
                        <p className="font-medium">{vendorStore.selectedOrder.quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Customer Info */}
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">Customer Information</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                        <span className="font-semibold text-slate-600">
                          {vendorStore.selectedOrder.customer.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{vendorStore.selectedOrder.customer.name}</p>
                        <p className="text-sm text-slate-500">{vendorStore.selectedOrder.customer.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <span>{vendorStore.selectedOrder.customer.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>{vendorStore.selectedOrder.customer.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Order Info */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-600">
                        Ordered: {formatDate(vendorStore.selectedOrder.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-slate-400" />
                      <span className="font-semibold text-amber-600">
                        PKR {vendorStore.selectedOrder.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Update */}
                {vendorStore.selectedOrder.status !== 'delivered' && (
                  <div className="bg-slate-50 rounded-xl p-4">
                    <h4 className="font-semibold text-slate-900 mb-3">Update Order Status</h4>
                    <div className="flex flex-wrap gap-2">
                      {statusOptions.map((status) => (
                        <Button
                          key={status}
                          variant={vendorStore.selectedOrder?.status === status ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => handleStatusUpdate(vendorStore.selectedOrder!.id, status)}
                          disabled={vendorStore.selectedOrder?.status === status}
                          className={vendorStore.selectedOrder?.status === status ? STATUS_COLORS[status] : ''}
                        >
                          {STATUS_LABELS[status]}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                {vendorStore.selectedOrder.notes && (
                  <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      <span className="font-medium text-amber-800">Customer Notes</span>
                    </div>
                    <p className="text-amber-700">{vendorStore.selectedOrder.notes}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
