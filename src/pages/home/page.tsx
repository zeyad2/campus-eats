
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import TopNav from '../../components/feature/TopNav';
import BottomNav from '../../components/feature/BottomNav';

const categories = [
  { id: 1, name: 'Pizza', icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20pizza%20slice%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=pizza1&orientation=squarish' },
  { id: 2, name: 'Burgers', icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20hamburger%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=burger1&orientation=squarish' },
  { id: 3, name: 'Asian', icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20noodle%20bowl%20with%20chopsticks%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=asian1&orientation=squarish' },
  { id: 4, name: 'Coffee', icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20coffee%20cup%20with%20steam%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=coffee1&orientation=squarish' },
  { id: 5, name: 'Healthy', icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20salad%20bowl%20with%20vegetables%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=healthy1&orientation=squarish' },
  { id: 6, name: 'Desserts', icon: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20ice%20cream%20cone%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=dessert1&orientation=squarish' }
];

const vendors = [
  {
    id: 1,
    name: 'Mario\'s Pizza Palace',
    category: 'Italian',
    rating: 4.8,
    pickupTime: '15-25 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20pizza%20restaurant%20storefront%20with%20warm%20lighting%2C%20cozy%20Italian%20atmosphere%2C%20wood-fired%20oven%20visible%2C%20rustic%20brick%20walls%2C%20hanging%20plants%2C%20welcoming%20entrance%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=mario1&orientation=landscape',
    promo: '20% OFF First Order'
  },
  {
    id: 2,
    name: 'Campus Burger Co.',
    category: 'American',
    rating: 4.6,
    pickupTime: '10-20 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20burger%20restaurant%20interior%20with%20industrial%20design%2C%20exposed%20brick%20walls%2C%20neon%20signs%2C%20gourmet%20burger%20display%2C%20trendy%20atmosphere%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=burger2&orientation=landscape',
    promo: 'Buy 1 Get 1 Free'
  },
  {
    id: 3,
    name: 'Zen Garden Asian',
    category: 'Asian Fusion',
    rating: 4.9,
    pickupTime: '20-30 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20Asian%20restaurant%20with%20bamboo%20decor%2C%20zen%20garden%20elements%2C%20traditional%20lanterns%2C%20fresh%20sushi%20display%2C%20minimalist%20design%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=asian2&orientation=landscape',
    promo: 'Student Special'
  },
  {
    id: 4,
    name: 'Brew & Beans Cafe',
    category: 'Coffee & Pastries',
    rating: 4.7,
    pickupTime: '5-15 min',
    image: 'https://readdy.ai/api/search-image?query=Cozy%20coffee%20shop%20interior%20with%20exposed%20brick%20walls%2C%20vintage%20furniture%2C%20coffee%20bean%20displays%2C%20pastry%20counter%2C%20warm%20lighting%2C%20hipster%20atmosphere%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=coffee2&orientation=landscape',
    promo: 'Student Discount 15%'
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleVendorClick = (vendor: typeof vendors[0]) => {
    navigate(`/restaurant?id=${vendor.id}&name=${encodeURIComponent(vendor.name)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        rightAction={
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
              <i className="ri-notification-line text-lg"></i>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-100 text-teal-600">
              <i className="ri-shopping-cart-line text-lg"></i>
            </button>
          </div>
        }
      />

      <div className="pt-20 pb-20 px-4">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Hey Sarah! 👋
          </h1>
          <p className="text-gray-600">What are you craving today?</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center">
              <i className="ri-search-line text-gray-400 text-lg"></i>
            </div>
            <input
              type="text"
              placeholder="Search for food, restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        </div>

        {/* Promo Banner */}
        <Card className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-1">🎉 Welcome Bonus!</h3>
              <p className="text-orange-100 text-sm mb-3">Get 25% off your first 3 orders</p>
              <Button variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-orange-600">
                Claim Now
              </Button>
            </div>
            <div className="w-20 h-20 flex items-center justify-center">
              <i className="ri-gift-line text-4xl text-orange-200"></i>
            </div>
          </div>
        </Card>

        {/* Categories */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
          <div className="grid grid-cols-3 gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="w-12 h-12 mb-2 overflow-hidden rounded-xl">
                  <img 
                    src={category.icon} 
                    alt={category.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center whitespace-nowrap overflow-hidden text-ellipsis">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Popular Vendors */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Popular Near You</h2>
            <button 
              className="text-orange-500 text-sm font-medium hover:text-orange-600 transition-colors"
              onClick={() => navigate('/restaurants')}
            >
              See All
            </button>
          </div>
          
          <div className="space-y-4">
            {vendors.map((vendor) => (
              <Card 
                key={vendor.id} 
                className="hover:shadow-lg transition-all duration-200 cursor-pointer"
                onClick={() => handleVendorClick(vendor)}
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={vendor.image} 
                      alt={vendor.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm truncate">
                        {vendor.name}
                      </h3>
                      <div className="flex items-center gap-1 ml-2">
                        <i className="ri-star-fill text-yellow-400 text-xs"></i>
                        <span className="text-xs font-medium text-gray-700">{vendor.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-500 mb-2">{vendor.category}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <i className="ri-time-line text-gray-400 text-xs"></i>
                        <span className="text-xs text-gray-600">{vendor.pickupTime}</span>
                      </div>
                      
                      {vendor.promo && (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                          {vendor.promo}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center hover:shadow-lg transition-all duration-200">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <i className="ri-history-line text-teal-600 text-xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">Order Again</h3>
            <p className="text-xs text-gray-500">Reorder your favorites</p>
          </Card>
          
          <Card 
            className="text-center hover:shadow-lg transition-all duration-200 cursor-pointer"
            onClick={() => navigate('/rewards')}
          >
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <i className="ri-gift-line text-orange-600 text-xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">Rewards</h3>
            <p className="text-xs text-gray-500">1,250 points available</p>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
