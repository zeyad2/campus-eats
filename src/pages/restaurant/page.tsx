
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import TopNav from '../../components/feature/TopNav';
import BottomNav from '../../components/feature/BottomNav';

const menuCategories = [
  { id: 'all', label: 'All Items' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'appetizers', label: 'Appetizers' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'desserts', label: 'Desserts' }
];

const menuItems = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, tomato sauce, basil, olive oil',
    price: 18.99,
    category: 'pizza',
    image: 'https://readdy.ai/api/search-image?query=Delicious%20margherita%20pizza%20with%20fresh%20basil%20and%20mozzarella%2C%20wood-fired%20oven%20baked%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality%2C%20simple%20background&width=300&height=200&seq=margherita1&orientation=landscape',
    popular: true,
    spicy: false
  },
  {
    id: 2,
    name: 'Pepperoni Supreme',
    description: 'Pepperoni, mozzarella, tomato sauce, oregano',
    price: 21.99,
    category: 'pizza',
    image: 'https://readdy.ai/api/search-image?query=Pepperoni%20pizza%20with%20melted%20cheese%2C%20crispy%20pepperoni%20slices%2C%20golden%20crust%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality%2C%20simple%20background&width=300&height=200&seq=pepperoni1&orientation=landscape',
    popular: false,
    spicy: false
  },
  {
    id: 3,
    name: 'Garlic Bread',
    description: 'Crispy bread with garlic butter and herbs',
    price: 6.99,
    category: 'appetizers',
    image: 'https://readdy.ai/api/search-image?query=Golden%20garlic%20bread%20with%20herbs%20and%20butter%2C%20crispy%20texture%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality%2C%20simple%20background&width=300&height=200&seq=garlic1&orientation=landscape',
    popular: true,
    spicy: false
  },
  {
    id: 4,
    name: 'Spicy Arrabbiata',
    description: 'Tomato sauce, chili peppers, garlic, mozzarella',
    price: 19.99,
    category: 'pizza',
    image: 'https://readdy.ai/api/search-image?query=Spicy%20arrabbiata%20pizza%20with%20chili%20peppers%2C%20tomato%20sauce%2C%20melted%20cheese%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality%2C%20simple%20background&width=300&height=200&seq=arrabbiata1&orientation=landscape',
    popular: false,
    spicy: true
  },
  {
    id: 5,
    name: 'Classic Coke',
    description: 'Refreshing cola drink',
    price: 2.99,
    category: 'drinks',
    image: 'https://readdy.ai/api/search-image?query=Classic%20cola%20drink%20in%20glass%20with%20ice%2C%20refreshing%20beverage%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20clean%20background%2C%20restaurant%20quality&width=300&height=200&seq=coke1&orientation=landscape',
    popular: false,
    spicy: false
  },
  {
    id: 6,
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 8.99,
    category: 'desserts',
    image: 'https://readdy.ai/api/search-image?query=Classic%20tiramisu%20dessert%20with%20cocoa%20powder%2C%20layers%20of%20mascarpone%20and%20coffee%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20elegant%20plating%2C%20restaurant%20quality%2C%20simple%20background&width=300&height=200&seq=tiramisu1&orientation=landscape',
    popular: true,
    spicy: false
  }
];

const restaurantInfo = {
  name: 'Mario\'s Pizza Palace',
  category: 'Italian • Pizza',
  rating: 4.8,
  reviews: 324,
  pickupTime: '15-25 min',
  image: 'https://readdy.ai/api/search-image?query=Modern%20pizza%20restaurant%20storefront%20with%20warm%20lighting%2C%20cozy%20Italian%20atmosphere%2C%20wood-fired%20oven%20visible%2C%20rustic%20brick%20walls%2C%20hanging%20plants%2C%20welcoming%20entrance%2C%20professional%20food%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20appetizing%20presentation&width=400&height=250&seq=mario3&orientation=landscape',
  promo: '20% OFF First Order'
};

export default function Restaurant() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState<{[key: number]: number}>({});
  const [showCart, setShowCart] = useState(false);

  const restaurantId = searchParams.get('id') || '1';
  const restaurantName = searchParams.get('name') || restaurantInfo.name;

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(item => item.id === parseInt(itemId));
      return total + (item ? item.price * quantity : 0);
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  };

  const handleCheckout = () => {
    const checkoutData = {
      items: Object.entries(cart).map(([itemId, quantity]) => {
        const item = menuItems.find(item => item.id === parseInt(itemId));
        return {
          id: parseInt(itemId),
          name: item?.name || '',
          price: item?.price || 0,
          quantity,
          image: item?.image || ''
        };
      }),
      restaurant: restaurantName,
      subtotal: getCartTotal()
    };
    
    navigate('/checkout', { state: checkoutData });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        title={restaurantName}
        leftAction={
          <button 
            onClick={() => navigate('/')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm"
          >
            <i className="ri-arrow-left-line text-gray-700 text-lg"></i>
          </button>
        }
        rightAction={
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <i className="ri-heart-line text-lg"></i>
          </button>
        }
      />

      <div className="pt-20 pb-20 px-4">
        {/* Restaurant Header */}
        <Card className="mb-6">
          <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
            <img 
              src={restaurantInfo.image} 
              alt={restaurantInfo.name}
              className="w-full h-full object-cover object-top"
            />
            {restaurantInfo.promo && (
              <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {restaurantInfo.promo}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h1 className="text-xl font-bold text-gray-900">
                {restaurantInfo.name}
              </h1>
              <div className="flex items-center gap-1">
                <i className="ri-star-fill text-yellow-400"></i>
                <span className="font-medium text-gray-700">{restaurantInfo.rating}</span>
                <span className="text-sm text-gray-500">({restaurantInfo.reviews})</span>
              </div>
            </div>

            <p className="text-gray-600">{restaurantInfo.category}</p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1">
                <i className="ri-time-line text-gray-400"></i>
                <span className="text-sm text-gray-600">{restaurantInfo.pickupTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <i className="ri-map-pin-line text-gray-400"></i>
                <span className="text-sm text-gray-600">Campus Area</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-all duration-200">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                          {item.name}
                        </h3>
                        {item.popular && (
                          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">
                            Popular
                          </span>
                        )}
                        {item.spicy && (
                          <i className="ri-fire-line text-red-500 text-sm"></i>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gray-900 flex-shrink-0">
                      ${item.price}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      {cart[item.id] && (
                        <span className="text-orange-600 font-medium">
                          {cart[item.id]} in cart
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {cart[item.id] ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center"
                          >
                            <i className="ri-subtract-line text-sm"></i>
                          </button>
                          <span className="font-medium text-gray-900 min-w-[20px] text-center">
                            {cart[item.id]}
                          </span>
                          <button
                            onClick={() => addToCart(item.id)}
                            className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center"
                          >
                            <i className="ri-add-line text-sm"></i>
                          </button>
                        </div>
                      ) : (
                        <Button size="sm" onClick={() => addToCart(item.id)}>
                          Add to Cart
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Button */}
      {getCartItemCount() > 0 && (
        <div className="fixed bottom-20 left-4 right-4 z-40">
          <Button 
            className="w-full py-4 text-lg font-semibold relative"
            onClick={() => setShowCart(true)}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <i className="ri-shopping-cart-line"></i>
                <span>{getCartItemCount()} items</span>
              </div>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
          </Button>
        </div>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Your Order</h3>
                <button 
                  onClick={() => setShowCart(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
            </div>
            
            <div className="p-4 overflow-y-auto max-h-[50vh]">
              <div className="space-y-4">
                {Object.entries(cart).map(([itemId, quantity]) => {
                  const item = menuItems.find(item => item.id === parseInt(itemId));
                  if (!item) return null;
                  
                  return (
                    <div key={itemId} className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                        <p className="text-sm text-gray-600">${item.price} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center"
                        >
                          <i className="ri-subtract-line text-sm"></i>
                        </button>
                        <span className="font-medium text-gray-900 min-w-[20px] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => addToCart(item.id)}
                          className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center"
                        >
                          <i className="ri-add-line text-sm"></i>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-lg font-bold text-gray-900">${getCartTotal().toFixed(2)}</span>
              </div>
              <Button className="w-full py-3" onClick={handleCheckout}>
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
