
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import TopNav from '../../components/feature/TopNav';
import BottomNav from '../../components/feature/BottomNav';

const categories = [
  { id: 'all', name: 'All', icon: 'ri-restaurant-line' },
  { id: 'pizza', name: 'Pizza', icon: 'ri-cake-line' },
  { id: 'burgers', name: 'Burgers', icon: 'ri-restaurant-2-line' },
  { id: 'asian', name: 'Asian', icon: 'ri-bowl-line' },
  { id: 'coffee', name: 'Coffee', icon: 'ri-cup-line' },
  { id: 'healthy', name: 'Healthy', icon: 'ri-leaf-line' },
  { id: 'desserts', name: 'Desserts', icon: 'ri-cake-2-line' }
];

const allVendors = [
  {
    id: 1,
    name: 'Mario\'s Pizza Palace',
    category: 'pizza',
    categoryName: 'Italian',
    rating: 4.8,
    pickupTime: '15-25 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20pizza%20restaurant%20storefront%20with%20warm%20lighting%2C%20cozy%20Italian%20atmosphere%2C%20wood-fired%20oven%20visible%2C%20rustic%20brick%20walls%2C%20hanging%20plants%2C%20welcoming%20entrance%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=mario1&orientation=landscape',
    promo: '20% OFF First Order',
    featured: true
  },
  {
    id: 2,
    name: 'Campus Burger Co.',
    category: 'burgers',
    categoryName: 'American',
    rating: 4.6,
    pickupTime: '10-20 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20burger%20restaurant%20interior%20with%20industrial%20design%2C%20exposed%20brick%20walls%2C%20neon%20signs%2C%20gourmet%20burger%20display%2C%20trendy%20atmosphere%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=burger2&orientation=landscape',
    promo: 'Buy 1 Get 1 Free',
    featured: true
  },
  {
    id: 3,
    name: 'Zen Garden Asian',
    category: 'asian',
    categoryName: 'Asian Fusion',
    rating: 4.9,
    pickupTime: '20-30 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20Asian%20restaurant%20with%20bamboo%20decor%2C%20zen%20garden%20elements%2C%20traditional%20lanterns%2C%20fresh%20sushi%20display%2C%20minimalist%20design%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=asian2&orientation=landscape',
    promo: 'Student Special',
    featured: true
  },
  {
    id: 4,
    name: 'Brew & Beans Cafe',
    category: 'coffee',
    categoryName: 'Coffee & Pastries',
    rating: 4.7,
    pickupTime: '5-15 min',
    image: 'https://readdy.ai/api/search-image?query=Cozy%20coffee%20shop%20interior%20with%20exposed%20brick%20walls%2C%20vintage%20furniture%2C%20coffee%20bean%20displays%2C%20pastry%20counter%2C%20warm%20lighting%2C%20hipster%20atmosphere%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=coffee2&orientation=landscape',
    promo: 'Student Discount 15%',
    featured: true
  },
  {
    id: 5,
    name: 'Green Bowl Kitchen',
    category: 'healthy',
    categoryName: 'Healthy & Fresh',
    rating: 4.5,
    pickupTime: '12-18 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20healthy%20food%20restaurant%20with%20fresh%20vegetables%20display%2C%20green%20plants%2C%20natural%20lighting%2C%20organic%20ingredients%2C%20clean%20minimalist%20design%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=healthy2&orientation=landscape',
    promo: 'Fresh Daily'
  },
  {
    id: 6,
    name: 'Sweet Dreams Bakery',
    category: 'desserts',
    categoryName: 'Bakery & Desserts',
    rating: 4.8,
    pickupTime: '8-15 min',
    image: 'https://readdy.ai/api/search-image?query=Charming%20bakery%20interior%20with%20display%20cases%20full%20of%20pastries%2C%20cakes%2C%20and%20desserts%2C%20warm%20lighting%2C%20vintage%20decor%2C%20cozy%20atmosphere%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=dessert2&orientation=landscape',
    promo: 'Sweet Deals'
  },
  {
    id: 7,
    name: 'Taco Fiesta',
    category: 'burgers',
    categoryName: 'Mexican',
    rating: 4.4,
    pickupTime: '15-22 min',
    image: 'https://readdy.ai/api/search-image?query=Vibrant%20Mexican%20restaurant%20with%20colorful%20decorations%2C%20traditional%20tiles%2C%20festive%20atmosphere%2C%20taco%20display%2C%20authentic%20Mexican%20cuisine%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=taco1&orientation=landscape',
    promo: 'Fiesta Special'
  },
  {
    id: 8,
    name: 'Noodle House Express',
    category: 'asian',
    categoryName: 'Chinese',
    rating: 4.3,
    pickupTime: '18-25 min',
    image: 'https://readdy.ai/api/search-image?query=Modern%20Chinese%20noodle%20restaurant%20with%20open%20kitchen%2C%20steaming%20woks%2C%20red%20lanterns%2C%20traditional%20elements%2C%20noodle%20preparation%20area%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=noodle1&orientation=landscape',
    promo: 'Express Deal'
  },
  {
    id: 9,
    name: 'Artisan Coffee Roasters',
    category: 'coffee',
    categoryName: 'Specialty Coffee',
    rating: 4.9,
    pickupTime: '5-12 min',
    image: 'https://readdy.ai/api/search-image?query=Artisan%20coffee%20shop%20with%20coffee%20roasting%20equipment%2C%20exposed%20brick%20walls%2C%20industrial%20design%2C%20coffee%20bean%20displays%2C%20barista%20at%20work%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=artisan1&orientation=landscape',
    promo: 'Roasted Fresh'
  },
  {
    id: 10,
    name: 'Slice of Heaven Pizza',
    category: 'pizza',
    categoryName: 'New York Style',
    rating: 4.6,
    pickupTime: '12-20 min',
    image: 'https://readdy.ai/api/search-image?query=New%20York%20style%20pizza%20shop%20with%20large%20pizza%20slices%20display%2C%20checkered%20floor%2C%20classic%20pizza%20oven%2C%20urban%20atmosphere%2C%20authentic%20pizzeria%20feel%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=300&height=200&seq=slice1&orientation=landscape',
    promo: 'NY Special'
  }
];

export default function Restaurants() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured'); // featured, rating, time
  const navigate = useNavigate();

  const handleVendorClick = (vendor: typeof allVendors[0]) => {
    navigate(`/restaurant?id=${vendor.id}&name=${encodeURIComponent(vendor.name)}`);
  };

  const filteredVendors = allVendors
    .filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           vendor.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'time':
          return parseInt(a.pickupTime) - parseInt(b.pickupTime);
        case 'featured':
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        title="All Restaurants"
        showBack={true}
        rightAction={
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
              <i className="ri-search-line text-lg"></i>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-100 text-teal-600">
              <i className="ri-shopping-cart-line text-lg"></i>
            </button>
          </div>
        }
      />

      <div className="pt-20 pb-20 px-4">
        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center">
              <i className="ri-search-line text-gray-400 text-lg"></i>
            </div>
            <input
              type="text"
              placeholder="Search restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <i className={`${category.icon} text-sm`}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-600">
            {filteredVendors.length} restaurants found
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm font-medium text-orange-600 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="rating">Rating</option>
              <option value="time">Pickup Time</option>
            </select>
          </div>
        </div>

        {/* Restaurants List */}
        <div className="space-y-4">
          {filteredVendors.map((vendor) => (
            <Card 
              key={vendor.id} 
              className="hover:shadow-lg transition-all duration-200 cursor-pointer"
              onClick={() => handleVendorClick(vendor)}
            >
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <img 
                    src={vendor.image} 
                    alt={vendor.name}
                    className="w-full h-full object-cover object-top"
                  />
                  {vendor.featured && (
                    <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 text-base truncate">
                      {vendor.name}
                    </h3>
                    <div className="flex items-center gap-1 ml-2">
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                      <span className="text-sm font-medium text-gray-700">{vendor.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-2">{vendor.categoryName}</p>
                  
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      <i className="ri-time-line text-gray-400 text-sm"></i>
                      <span className="text-sm text-gray-600">{vendor.pickupTime}</span>
                    </div>
                  </div>
                  
                  {vendor.promo && (
                    <div className="flex justify-end">
                      <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">
                        {vendor.promo}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-restaurant-line text-2xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
