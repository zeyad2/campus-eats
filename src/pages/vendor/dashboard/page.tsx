
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

const todayStats = {
  totalOrders: 47,
  revenue: 1247.50,
  avgOrderValue: 26.54,
  completionRate: 94
};

const recentOrders = [
  {
    id: 'ORD-2024-001',
    customer: 'Sarah J.',
    items: ['Margherita Pizza (Large)', 'Garlic Bread'],
    total: 24.99,
    status: 'preparing',
    orderTime: '2:45 PM',
    estimatedTime: '12 min'
  },
  {
    id: 'ORD-2024-002',
    customer: 'Mike R.',
    items: ['Pepperoni Supreme', 'Coke'],
    total: 24.98,
    status: 'ready',
    orderTime: '2:30 PM',
    estimatedTime: 'Ready'
  },
  {
    id: 'ORD-2024-003',
    customer: 'Emma L.',
    items: ['Spicy Arrabbiata', 'Tiramisu'],
    total: 28.98,
    status: 'completed',
    orderTime: '2:15 PM',
    estimatedTime: 'Picked up'
  }
];

const statusConfig = {
  preparing: { 
    label: 'Preparing', 
    color: 'text-orange-600 bg-orange-100',
    icon: 'ri-restaurant-line',
    action: 'Mark Ready'
  },
  ready: { 
    label: 'Ready', 
    color: 'text-green-600 bg-green-100',
    icon: 'ri-check-line',
    action: 'Mark Picked Up'
  },
  completed: { 
    label: 'Completed', 
    color: 'text-gray-600 bg-gray-100',
    icon: 'ri-check-double-line',
    action: null
  }
};

export default function VendorDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(recentOrders);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus, estimatedTime: newStatus === 'ready' ? 'Ready' : 'Picked up' }
        : order
    ));
  };

  const getNextStatus = (currentStatus: string) => {
    if (currentStatus === 'preparing') return 'ready';
    if (currentStatus === 'ready') return 'completed';
    return currentStatus;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mario's Pizza Palace</h1>
              <p className="text-gray-600">Vendor Dashboard</p>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/vendor/menu')}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600"
              >
                <i className="ri-restaurant-line text-lg"></i>
              </button>
              <button 
                onClick={() => navigate('/vendor/analytics')}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-100 text-teal-600"
              >
                <i className="ri-bar-chart-line text-lg"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Today's Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <i className="ri-shopping-bag-line text-orange-600 text-xl"></i>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{todayStats.totalOrders}</div>
              <div className="text-sm text-gray-500">Total Orders</div>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <i className="ri-money-dollar-circle-line text-green-600 text-xl"></i>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">${todayStats.revenue}</div>
              <div className="text-sm text-gray-500">Revenue</div>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <i className="ri-calculator-line text-blue-600 text-xl"></i>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">${todayStats.avgOrderValue}</div>
              <div className="text-sm text-gray-500">Avg Order</div>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <i className="ri-trophy-line text-purple-600 text-xl"></i>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{todayStats.completionRate}%</div>
              <div className="text-sm text-gray-500">Completion</div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Button 
            className="py-4"
            onClick={() => navigate('/vendor/menu')}
          >
            <i className="ri-restaurant-line mr-2"></i>
            Manage Menu
          </Button>
          <Button 
            variant="secondary" 
            className="py-4"
            onClick={() => navigate('/vendor/analytics')}
          >
            <i className="ri-bar-chart-line mr-2"></i>
            View Analytics
          </Button>
        </div>

        {/* Recent Orders */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <button 
              onClick={() => navigate('/vendor/orders')}
              className="text-orange-500 text-sm font-medium"
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        Order #{order.id.slice(-3)}
                      </h4>
                      <span className="text-sm text-gray-500">• {order.customer}</span>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">
                      {order.items.join(', ')}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">{order.orderTime}</span>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[order.status as keyof typeof statusConfig].color}`}>
                        <i className={`${statusConfig[order.status as keyof typeof statusConfig].icon} text-xs`}></i>
                        <span>{order.estimatedTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900 mb-2">${order.total}</div>
                    {statusConfig[order.status as keyof typeof statusConfig].action && (
                      <Button 
                        size="sm" 
                        className="text-xs px-3"
                        onClick={() => updateOrderStatus(order.id, getNextStatus(order.status))}
                      >
                        {statusConfig[order.status as keyof typeof statusConfig].action}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
