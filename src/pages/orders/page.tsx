
import { useState } from 'react';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import TopNav from '../../components/feature/TopNav';
import BottomNav from '../../components/feature/BottomNav';

const orderTabs = [
  { id: 'active', label: 'Active', count: 2 },
  { id: 'history', label: 'History', count: 12 }
];

const activeOrders = [
  {
    id: 'ORD-2024-001',
    restaurant: 'Mario\'s Pizza Palace',
    items: ['Margherita Pizza (Large)', 'Garlic Bread', 'Coke'],
    total: 24.99,
    status: 'preparing',
    estimatedTime: '12 min',
    image: 'https://readdy.ai/api/search-image?query=Delicious%20margherita%20pizza%20with%20fresh%20basil%20and%20mozzarella%2C%20wood-fired%20oven%20baked%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=80&height=80&seq=pizza2&orientation=squarish',
    orderTime: '2:45 PM'
  },
  {
    id: 'ORD-2024-002',
    restaurant: 'Brew & Beans Cafe',
    items: ['Cappuccino', 'Blueberry Muffin'],
    total: 8.50,
    status: 'ready',
    estimatedTime: 'Ready for pickup',
    image: 'https://readdy.ai/api/search-image?query=Perfect%20cappuccino%20with%20latte%20art%20in%20white%20ceramic%20cup%2C%20blueberry%20muffin%20on%20plate%2C%20coffee%20shop%20setting%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20appetizing%20presentation&width=80&height=80&seq=coffee4&orientation=squarish',
    orderTime: '1:30 PM'
  }
];

const orderHistory = [
  {
    id: 'ORD-2024-003',
    restaurant: 'Zen Garden Asian',
    items: ['Chicken Teriyaki Bowl', 'Miso Soup', 'Green Tea'],
    total: 18.75,
    status: 'completed',
    date: 'Yesterday',
    image: 'https://readdy.ai/api/search-image?query=Japanese%20teriyaki%20chicken%20bowl%20with%20rice%20and%20vegetables%2C%20miso%20soup%2C%20traditional%20presentation%2C%20professional%20food%20photography%2C%20appetizing%20colors%2C%20restaurant%20quality&width=80&height=80&seq=asian4&orientation=squarish',
    rating: 5
  },
  {
    id: 'ORD-2024-004',
    restaurant: 'Campus Burger Co.',
    items: ['Classic Cheeseburger', 'Sweet Potato Fries', 'Milkshake'],
    total: 16.25,
    status: 'completed',
    date: '2 days ago',
    image: 'https://readdy.ai/api/search-image?query=Gourmet%20cheeseburger%20with%20lettuce%20tomato%2C%20sweet%20potato%20fries%2C%20chocolate%20milkshake%2C%20restaurant%20presentation%2C%20professional%20food%20photography%2C%20appetizing%20lighting&width=80&height=80&seq=burger4&orientation=squarish',
    rating: 4
  },
  {
    id: 'ORD-2024-005',
    restaurant: 'Green Bowl Kitchen',
    items: ['Mediterranean Salad', 'Quinoa Bowl', 'Fresh Juice'],
    total: 21.50,
    status: 'completed',
    date: '3 days ago',
    image: 'https://readdy.ai/api/search-image?query=Fresh%20Mediterranean%20salad%20with%20quinoa%2C%20vegetables%2C%20healthy%20ingredients%2C%20colorful%20presentation%2C%20natural%20lighting%2C%20professional%20food%20photography%2C%20appetizing%20healthy%20meal&width=80&height=80&seq=healthy3&orientation=squarish',
    rating: 5
  }
];

const statusConfig = {
  preparing: { 
    label: 'Preparing', 
    color: 'text-orange-600 bg-orange-100',
    icon: 'ri-restaurant-line'
  },
  ready: { 
    label: 'Ready for Pickup', 
    color: 'text-green-600 bg-green-100',
    icon: 'ri-check-line'
  },
  completed: { 
    label: 'Completed', 
    color: 'text-gray-600 bg-gray-100',
    icon: 'ri-check-double-line'
  }
};

export default function Orders() {
  const [activeTab, setActiveTab] = useState('active');

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i 
        key={i} 
        className={`ri-star-${i < rating ? 'fill' : 'line'} text-yellow-400 text-sm`}
      ></i>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        title="My Orders"
        rightAction={
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <i className="ri-history-line text-lg"></i>
          </button>
        }
      />

      <div className="pt-20 pb-20 px-4">
        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex bg-gray-100 rounded-2xl p-1">
            {orderTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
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

        {/* Active Orders */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            {activeOrders.length === 0 ? (
              <Card className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-file-list-line text-gray-400 text-2xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">No Active Orders</h3>
                <p className="text-gray-500 text-sm mb-4">You don't have any active orders right now</p>
                <Button>Browse Restaurants</Button>
              </Card>
            ) : (
              activeOrders.map((order) => (
                <Card key={order.id} className="hover:shadow-lg transition-all duration-200">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={order.image} 
                        alt="Order"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="min-w-0 flex-1 pr-2">
                          <h3 className="font-semibold text-gray-900 text-sm truncate">
                            {order.restaurant}
                          </h3>
                          <p className="text-xs text-gray-500">Order #{order.id.slice(-3)}</p>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                          ${order.total}
                        </span>
                      </div>
                      
                      <div className="mb-3">
                        <p className="text-xs text-gray-600 mb-1 line-clamp-2">
                          {order.items.slice(0, 2).join(', ')}
                          {order.items.length > 2 && ` +${order.items.length - 2} more`}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[order.status as keyof typeof statusConfig].color}`}>
                          <i className={`${statusConfig[order.status as keyof typeof statusConfig].icon} text-xs`}></i>
                          <span className="truncate">{order.estimatedTime}</span>
                        </div>
                        
                        <Button size="sm" className="px-4 flex-shrink-0">
                          Track Order
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Order History */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {orderHistory.map((order) => (
              <Card key={order.id} className="hover:shadow-lg transition-all duration-200">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={order.image} 
                      alt="Order"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="min-w-0 flex-1 pr-2">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                          {order.restaurant}
                        </h3>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                        ${order.total}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {order.items.slice(0, 2).join(', ')}
                        {order.items.length > 2 && ` +${order.items.length - 2} more`}
                      </p>
                      
                      <div className="flex items-center gap-1">
                        {renderStars(order.rating)}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.completed.color}`}>
                        <i className={`${statusConfig.completed.icon} text-xs`}></i>
                        Completed
                      </div>
                      
                      <Button variant="outline" size="sm" className="px-3 flex-shrink-0">
                        Reorder
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            
            <div className="text-center pt-4">
              <Button variant="outline">
                Load More Orders
              </Button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
