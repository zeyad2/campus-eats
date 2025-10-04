
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import TopNav from '../../components/feature/TopNav';
import BottomNav from '../../components/feature/BottomNav';

const menuItems = [
  {
    id: 1,
    icon: 'ri-user-line',
    title: 'Personal Information',
    subtitle: 'Update your profile details',
    hasArrow: true
  },
  {
    id: 2,
    icon: 'ri-map-pin-line',
    title: 'Saved Addresses',
    subtitle: 'Manage pickup locations',
    hasArrow: true
  },
  {
    id: 3,
    icon: 'ri-heart-line',
    title: 'Favorites',
    subtitle: 'Your favorite restaurants',
    hasArrow: true
  },
  {
    id: 4,
    icon: 'ri-gift-line',
    title: 'Rewards & Points',
    subtitle: '1,250 points available',
    hasArrow: true,
    badge: '1,250',
    onClick: 'rewards'
  },
  {
    id: 5,
    icon: 'ri-coupon-line',
    title: 'Promo Codes',
    subtitle: '3 active offers',
    hasArrow: true,
    badge: '3'
  },
  {
    id: 6,
    icon: 'ri-notification-line',
    title: 'Notifications',
    subtitle: 'Manage your preferences',
    hasArrow: true
  },
  {
    id: 7,
    icon: 'ri-question-line',
    title: 'Help & Support',
    subtitle: 'Get help with your orders',
    hasArrow: true
  },
  {
    id: 8,
    icon: 'ri-settings-line',
    title: 'Settings',
    subtitle: 'App preferences',
    hasArrow: true
  }
];

const recentOrders = [
  {
    id: 1,
    restaurant: 'Mario\'s Pizza Palace',
    items: 'Margherita Pizza, Garlic Bread',
    date: '2 days ago',
    amount: '$24.50',
    status: 'Completed'
  },
  {
    id: 2,
    restaurant: 'Campus Burger Co.',
    items: 'Classic Burger, Fries',
    date: '1 week ago',
    amount: '$18.99',
    status: 'Completed'
  }
];

export default function Profile() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const handleMenuItemClick = (item: typeof menuItems[0]) => {
    if (item.onClick === 'rewards') {
      navigate('/rewards');
    }
    // Handle other menu items here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        title="Profile"
        rightAction={
          <button 
            onClick={() => setShowLogoutModal(true)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-600"
          >
            <i className="ri-logout-box-line text-lg"></i>
          </button>
        }
      />

      <div className="pt-20 pb-20 px-4">
        {/* Profile Header */}
        <Card className="mb-6 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-white">SJ</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">Sarah Johnson</h2>
          <p className="text-gray-600 text-sm mb-2">sarah.johnson@university.edu</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="text-center">
              <div className="font-semibold text-gray-900">47</div>
              <div className="text-gray-500">Orders</div>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-center">
              <div className="font-semibold text-gray-900">4.9</div>
              <div className="text-gray-500">Rating</div>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-center">
              <div className="font-semibold text-orange-600">Gold</div>
              <div className="text-gray-500">Member</div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="text-center hover:shadow-lg transition-all duration-200">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <i className="ri-history-line text-orange-600 text-xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">Order History</h3>
            <p className="text-xs text-gray-500">View past orders</p>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-all duration-200">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <i className="ri-wallet-line text-teal-600 text-xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">Payment Methods</h3>
            <p className="text-xs text-gray-500">Manage cards</p>
          </Card>
        </div>

        {/* Recent Orders */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <button className="text-orange-500 text-sm font-medium">View All</button>
          </div>
          
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <Card key={order.id} className="hover:shadow-lg transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">
                      {order.restaurant}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">{order.items}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500">{order.date}</span>
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{order.amount}</div>
                    <Button size="sm" variant="outline" className="mt-2 text-xs px-3">
                      Reorder
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item) => (
            <Card 
              key={item.id} 
              className="hover:shadow-lg transition-all duration-200 cursor-pointer"
              onClick={() => handleMenuItemClick(item)}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <i className={`${item.icon} text-gray-600 text-lg`}></i>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.subtitle}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">
                      {item.badge}
                    </span>
                  )}
                  {item.hasArrow && (
                    <i className="ri-arrow-right-s-line text-gray-400 text-lg"></i>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Logout Button */}
        <div className="mt-8">
          <Button 
            variant="outline" 
            className="w-full border-red-200 text-red-600 hover:bg-red-50"
            onClick={() => setShowLogoutModal(true)}
          >
            <i className="ri-logout-box-line mr-2"></i>
            Sign Out
          </Button>
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-logout-box-line text-red-600 text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign Out</h3>
              <p className="text-gray-600 text-sm mb-6">
                Are you sure you want to sign out of your account?
              </p>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-red-600 hover:bg-red-700"
                  onClick={() => {
                    // Handle logout logic here
                    setShowLogoutModal(false);
                  }}
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
