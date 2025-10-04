
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

const orderTabs = [
  { id: 'received', label: 'Received', count: 5 },
  { id: 'active', label: 'Active', count: 8 },
  { id: 'completed', label: 'Completed', count: 47 }
];

const receivedOrders = [
  {
    id: 'ORD-2024-006',
    customer: 'Alex Thompson',
    phone: '+1 (555) 234-5678',
    items: [
      { name: 'Margherita Pizza (Large)', quantity: 2, price: 37.98 },
      { name: 'Garlic Bread', quantity: 1, price: 6.99 }
    ],
    total: 44.97,
    status: 'received',
    orderTime: '3:15 PM',
    paymentMethod: 'paid',
    paymentType: 'Card',
    specialInstructions: 'Extra cheese on both pizzas',
    pickupLocation: 'Campus Library',
    estimatedTime: 25
  },
  {
    id: 'ORD-2024-007',
    customer: 'Jessica Brown',
    phone: '+1 (555) 345-6789',
    items: [
      { name: 'Pepperoni Supreme', quantity: 1, price: 21.99 },
      { name: 'Classic Coke', quantity: 2, price: 5.98 }
    ],
    total: 27.97,
    status: 'received',
    orderTime: '3:10 PM',
    paymentMethod: 'cash',
    paymentType: 'Cash on Delivery',
    specialInstructions: '',
    pickupLocation: 'Student Center',
    estimatedTime: 20
  },
  {
    id: 'ORD-2024-008',
    customer: 'David Wilson',
    phone: '+1 (555) 456-7890',
    items: [
      { name: 'Spicy Arrabbiata', quantity: 1, price: 19.99 },
      { name: 'Tiramisu', quantity: 1, price: 8.99 }
    ],
    total: 28.98,
    status: 'received',
    orderTime: '3:05 PM',
    paymentMethod: 'paid',
    paymentType: 'Apple Pay',
    specialInstructions: 'Make it extra spicy, please call when ready',
    pickupLocation: 'Dormitory Building A',
    estimatedTime: 18
  }
];

const activeOrders = [
  {
    id: 'ORD-2024-001',
    customer: 'Sarah Johnson',
    phone: '+1 (555) 123-4567',
    items: [
      { name: 'Margherita Pizza (Large)', quantity: 1, price: 18.99 },
      { name: 'Garlic Bread', quantity: 1, price: 6.99 }
    ],
    total: 25.98,
    status: 'preparing',
    orderTime: '2:45 PM',
    estimatedTime: 12,
    paymentMethod: 'paid',
    paymentType: 'Card',
    specialInstructions: 'Extra basil please',
    pickupLocation: 'Campus Library'
  },
  {
    id: 'ORD-2024-002',
    customer: 'Mike Rodriguez',
    phone: '+1 (555) 987-6543',
    items: [
      { name: 'Pepperoni Supreme', quantity: 1, price: 21.99 },
      { name: 'Classic Coke', quantity: 1, price: 2.99 }
    ],
    total: 24.98,
    status: 'ready',
    orderTime: '2:30 PM',
    estimatedTime: 0,
    paymentMethod: 'cash',
    paymentType: 'Cash on Delivery',
    specialInstructions: '',
    pickupLocation: 'Student Center'
  },
  {
    id: 'ORD-2024-003',
    customer: 'Emma Liu',
    phone: '+1 (555) 456-7890',
    items: [
      { name: 'Spicy Arrabbiata', quantity: 1, price: 19.99 },
      { name: 'Tiramisu', quantity: 1, price: 8.99 }
    ],
    total: 28.98,
    status: 'preparing',
    orderTime: '2:20 PM',
    estimatedTime: 8,
    paymentMethod: 'paid',
    paymentType: 'Google Pay',
    specialInstructions: 'Make it extra spicy',
    pickupLocation: 'Dormitory'
  }
];

const completedOrders = [
  {
    id: 'ORD-2024-004',
    customer: 'John Smith',
    items: [
      { name: 'Margherita Pizza', quantity: 2, price: 37.98 }
    ],
    total: 37.98,
    status: 'completed',
    orderTime: '1:45 PM',
    completedTime: '2:10 PM',
    paymentMethod: 'paid',
    paymentType: 'Card',
    pickupLocation: 'Campus Library'
  },
  {
    id: 'ORD-2024-005',
    customer: 'Lisa Chen',
    items: [
      { name: 'Pepperoni Supreme', quantity: 1, price: 21.99 },
      { name: 'Garlic Bread', quantity: 2, price: 13.98 }
    ],
    total: 35.97,
    status: 'completed',
    orderTime: '1:30 PM',
    completedTime: '1:55 PM',
    paymentMethod: 'cash',
    paymentType: 'Cash on Delivery',
    pickupLocation: 'Student Center'
  }
];

const statusConfig = {
  received: {
    label: 'New Order',
    color: 'text-blue-600 bg-blue-100',
    icon: 'ri-notification-3-line',
    nextAction: 'Start Preparing'
  },
  preparing: { 
    label: 'Preparing', 
    color: 'text-orange-600 bg-orange-100',
    icon: 'ri-restaurant-line',
    nextAction: 'Mark Ready'
  },
  ready: { 
    label: 'Ready for Pickup', 
    color: 'text-green-600 bg-green-100',
    icon: 'ri-check-line',
    nextAction: 'Mark Picked Up'
  },
  completed: { 
    label: 'Completed', 
    color: 'text-gray-600 bg-gray-100',
    icon: 'ri-check-double-line',
    nextAction: null
  }
};

const paymentStatusConfig = {
  paid: {
    label: 'Paid',
    color: 'text-green-600 bg-green-100',
    icon: 'ri-check-line'
  },
  cash: {
    label: 'Cash on Delivery',
    color: 'text-orange-600 bg-orange-100',
    icon: 'ri-money-dollar-circle-line'
  }
};

export default function VendorOrders() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('received');
  const [receivedOrdersList, setReceivedOrdersList] = useState(receivedOrders);
  const [activeOrdersList, setActiveOrdersList] = useState(activeOrders);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const updateOrderStatus = (orderId: string, newStatus: string, currentTab: string) => {
    if (currentTab === 'received') {
      const order = receivedOrdersList.find(o => o.id === orderId);
      if (order && newStatus === 'preparing') {
        // Move from received to active
        setReceivedOrdersList(prev => prev.filter(o => o.id !== orderId));
        setActiveOrdersList(prev => [...prev, { ...order, status: 'preparing' }]);
      }
    } else if (currentTab === 'active') {
      setActiveOrdersList(prev => prev.map(order => 
        order.id === orderId 
          ? { 
              ...order, 
              status: newStatus, 
              estimatedTime: newStatus === 'ready' ? 0 : order.estimatedTime 
            }
          : order
      ));
    }
    setSelectedOrder(null);
  };

  const getNextStatus = (currentStatus: string) => {
    if (currentStatus === 'received') return 'preparing';
    if (currentStatus === 'preparing') return 'ready';
    if (currentStatus === 'ready') return 'completed';
    return currentStatus;
  };

  const formatTime = (minutes: number) => {
    if (minutes <= 0) return 'Ready now';
    return `${minutes} min remaining`;
  };

  const getCurrentOrders = () => {
    switch (activeTab) {
      case 'received':
        return receivedOrdersList;
      case 'active':
        return activeOrdersList;
      case 'completed':
        return completedOrders;
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/vendor/dashboard')}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100"
            >
              <i className="ri-arrow-left-line text-gray-700 text-lg"></i>
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Order Management</h1>
              <p className="text-sm text-gray-600">Track and manage all orders</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex bg-gray-100 rounded-2xl p-1">
            {orderTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {getCurrentOrders().map((order) => (
            <Card key={order.id} className="hover:shadow-lg transition-all duration-200">
              <div className="space-y-4">
                {/* Order Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">
                        Order #{order.id.slice(-3)}
                      </h3>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[order.status as keyof typeof statusConfig].color}`}>
                        <i className={`${statusConfig[order.status as keyof typeof statusConfig].icon} text-xs`}></i>
                        <span>{statusConfig[order.status as keyof typeof statusConfig].label}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{order.customer}</p>
                    <p className="text-xs text-gray-500 mb-2">{order.orderTime} • {order.pickupLocation}</p>
                    
                    {/* Payment Status */}
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${paymentStatusConfig[order.paymentMethod as keyof typeof paymentStatusConfig].color}`}>
                        <i className={`${paymentStatusConfig[order.paymentMethod as keyof typeof paymentStatusConfig].icon} text-xs`}></i>
                        <span>{order.paymentType}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-lg">${order.total}</div>
                    {(order.status === 'preparing' || order.status === 'received') && order.estimatedTime && (
                      <div className="text-sm text-orange-600 font-medium">
                        {order.status === 'received' ? `Est. ${order.estimatedTime} min` : formatTime(order.estimatedTime)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-700">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-medium text-gray-900">${item.price}</span>
                      </div>
                    ))}
                  </div>
                  {order.specialInstructions && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-600">
                        <span className="font-medium">Special Instructions:</span> {order.specialInstructions}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <i className="ri-phone-line mr-1"></i>
                    Contact
                  </Button>
                  {statusConfig[order.status as keyof typeof statusConfig].nextAction && (
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => updateOrderStatus(order.id, getNextStatus(order.status), activeTab)}
                    >
                      {statusConfig[order.status as keyof typeof statusConfig].nextAction}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {getCurrentOrders().length === 0 && (
          <Card className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shopping-bag-line text-gray-400 text-2xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">No Orders Found</h3>
            <p className="text-gray-500 text-sm">
              {activeTab === 'received' && 'New orders will appear here'}
              {activeTab === 'active' && 'Active orders will appear here'}
              {activeTab === 'completed' && 'Completed orders will appear here'}
            </p>
          </Card>
        )}

        {/* Load More for Completed Orders */}
        {activeTab === 'completed' && getCurrentOrders().length > 0 && (
          <div className="text-center pt-4">
            <Button variant="outline">
              Load More Orders
            </Button>
          </div>
        )}
      </div>

      {/* Contact Customer Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-phone-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Customer</h3>
              <p className="text-gray-600 text-sm mb-1">{selectedOrder.customer}</p>
              <p className="text-gray-900 font-medium mb-2">{selectedOrder.phone}</p>
              <div className="bg-gray-50 rounded-lg p-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Order:</span>
                  <span className="font-medium">#{selectedOrder.id.slice(-3)}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-1">
                  <span className="text-gray-600">Payment:</span>
                  <span className="font-medium">{selectedOrder.paymentType}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-1">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-medium">${selectedOrder.total}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setSelectedOrder(null)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1"
                  onClick={() => {
                    window.location.href = `tel:${selectedOrder.phone}`;
                    setSelectedOrder(null);
                  }}
                >
                  <i className="ri-phone-line mr-1"></i>
                  Call Now
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
