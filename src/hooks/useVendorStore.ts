import { useState, useCallback } from 'react';
import type { Order, Vendor, OrderStatus } from '@/types';

// Mock vendor data
const mockVendor: Vendor = {
  id: 'v001',
  name: 'Ahmed Hassan',
  businessName: 'Hassan Traditional Footwear',
  email: 'ahmed@hassanfootwear.pk',
  phone: '+92 300 1234567',
  specialties: ['khussa', 'loafer', 'sandal'],
  rating: 4.8,
  completedOrders: 156,
};

// Mock orders for demo
const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    design: {
      id: 'd001',
      silhouette: 'khussa',
      material: 'premium-leather',
      baseColor: 'red',
      trimColor: 'gold',
      pattern: 'embroidered',
      hardware: 'pearl',
      generatedImage: '/images/generated/khussa-red-gold.jpg',
      prompt: 'Traditional red khussa with gold embroidery',
    },
    customer: {
      id: 'c001',
      name: 'Fatima Khan',
      email: 'fatima@email.com',
      phone: '+92 321 9876543',
      address: '123 Garden Town, Lahore',
    },
    size: 38,
    quantity: 1,
    price: 18500,
    status: 'in-production',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-16'),
    notes: 'Wedding order - urgent',
  },
  {
    id: 'ORD-2024-002',
    design: {
      id: 'd002',
      silhouette: 'block-heel',
      material: 'suede',
      baseColor: 'navy',
      trimColor: 'silver',
      pattern: 'solid',
      hardware: 'silver-buckle',
      generatedImage: '/images/generated/block-heel-navy-silver.jpg',
      prompt: 'Navy suede block heel with silver buckle',
    },
    customer: {
      id: 'c002',
      name: 'Ayesha Malik',
      email: 'ayesha@email.com',
      phone: '+92 333 4567890',
      address: '456 DHA Phase 5, Karachi',
    },
    size: 39,
    quantity: 2,
    price: 28000,
    status: 'pending',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    id: 'ORD-2024-003',
    design: {
      id: 'd003',
      silhouette: 'loafer',
      material: 'patent-leather',
      baseColor: 'black',
      trimColor: 'gold',
      pattern: 'solid',
      hardware: 'gold-chain',
      generatedImage: '/images/generated/loafer-black-gold.jpg',
      prompt: 'Black patent leather loafer with gold chain',
    },
    customer: {
      id: 'c003',
      name: 'Sana Ahmed',
      email: 'sana@email.com',
      phone: '+92 345 6789012',
      address: '789 F-10, Islamabad',
    },
    size: 37,
    quantity: 1,
    price: 16200,
    status: 'shipped',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-17'),
  },
  {
    id: 'ORD-2024-004',
    design: {
      id: 'd004',
      silhouette: 'stiletto',
      material: 'velvet',
      baseColor: 'maroon',
      trimColor: 'gold',
      pattern: 'solid',
      hardware: 'crystal',
      generatedImage: '/images/generated/stiletto-maroon-gold.jpg',
      prompt: 'Maroon velvet stiletto with crystal embellishments',
    },
    customer: {
      id: 'c004',
      name: 'Zara Qureshi',
      email: 'zara@email.com',
      phone: '+92 312 3456789',
      address: '321 Model Town, Lahore',
    },
    size: 40,
    quantity: 1,
    price: 19500,
    status: 'quality-check',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-17'),
    notes: 'Gift for sister',
  },
  {
    id: 'ORD-2024-005',
    design: {
      id: 'd005',
      silhouette: 'sandal',
      material: 'premium-leather',
      baseColor: 'tan',
      trimColor: 'gold',
      pattern: 'floral',
      hardware: 'none',
      generatedImage: '/images/generated/sandal-tan-gold.jpg',
      prompt: 'Tan leather sandal with floral embroidery',
    },
    customer: {
      id: 'c005',
      name: 'Maria Iqbal',
      email: 'maria@email.com',
      phone: '+92 334 5678901',
      address: '654 Gulberg, Lahore',
    },
    size: 38,
    quantity: 1,
    price: 14200,
    status: 'delivered',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-12'),
  },
];

export function useVendorStore() {
  const [vendor] = useState<Vendor>(mockVendor);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | OrderStatus>('all');

  const login = useCallback((email: string, password: string) => {
    // Mock authentication
    if (email === 'vendor@solemate.ai' && password === 'password') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setSelectedOrder(null);
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status, updatedAt: new Date() }
        : order
    ));
    
    if (selectedOrder?.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status, updatedAt: new Date() } : null);
    }
  }, [selectedOrder]);

  const filteredOrders = orders.filter(order => 
    activeTab === 'all' ? true : order.status === activeTab
  );

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    inProduction: orders.filter(o => o.status === 'in-production').length,
    qualityCheck: orders.filter(o => o.status === 'quality-check').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    revenue: orders.reduce((sum, o) => sum + o.price, 0),
  };

  return {
    vendor,
    orders,
    selectedOrder,
    isAuthenticated,
    activeTab,
    filteredOrders,
    orderStats,
    login,
    logout,
    setSelectedOrder,
    updateOrderStatus,
    setActiveTab,
  };
}
