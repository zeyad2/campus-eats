
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import TopNav from '../../components/feature/TopNav';

interface CheckoutItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CheckoutData {
  items: CheckoutItem[];
  restaurant: string;
  subtotal: number;
}

const paymentMethods = [
  { id: 'card', label: 'Credit/Debit Card', icon: 'ri-bank-card-line' },
  { id: 'apple', label: 'Apple Pay', icon: 'ri-apple-line' },
  { id: 'google', label: 'Google Pay', icon: 'ri-google-line' },
  { id: 'cash', label: 'Cash on Pickup', icon: 'ri-money-dollar-circle-line' }
];

const savedAddresses = [
  { id: 1, label: 'Campus Library', address: '123 University Ave, Campus', isDefault: true },
  { id: 2, label: 'Student Center', address: '456 College St, Campus', isDefault: false },
  { id: 3, label: 'Dormitory', address: '789 Residence Hall, Campus', isDefault: false }
];

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [selectedAddress, setSelectedAddress] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock data - in real app this would come from cart state
  const checkoutData: CheckoutData = location.state || {
    items: [
      {
        id: 1,
        name: 'Margherita Pizza',
        price: 18.99,
        quantity: 1,
        image: 'https://readdy.ai/api/search-image?query=Delicious%20margherita%20pizza%20with%20fresh%20basil%20and%20mozzarella%2C%20wood-fired%20oven%20baked%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=80&height=80&seq=margherita2&orientation=squarish'
      },
      {
        id: 3,
        name: 'Garlic Bread',
        price: 6.99,
        quantity: 1,
        image: 'https://readdy.ai/api/search-image?query=Golden%20garlic%20bread%20with%20herbs%20and%20butter%2C%20crispy%20texture%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality&width=80&height=80&seq=garlic2&orientation=squarish'
      }
    ],
    restaurant: 'Mario\'s Pizza Palace',
    subtotal: 25.98
  };

  const deliveryFee = 2.99;
  const serviceFee = 1.50;
  const tax = checkoutData.subtotal * 0.08;
  const total = checkoutData.subtotal + deliveryFee + serviceFee + tax;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      const orderId = 'ORD-' + Date.now();
      navigate('/order-confirmation', { 
        state: { 
          orderId,
          restaurant: checkoutData.restaurant,
          items: checkoutData.items,
          total: total,
          estimatedTime: '15-25 min'
        }
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        title="Checkout"
        leftAction={
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm"
          >
            <i className="ri-arrow-left-line text-gray-700 text-lg"></i>
          </button>
        }
      />

      <div className="pt-20 pb-32 px-4">
        {/* Order Summary */}
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <i className="ri-restaurant-line text-orange-600 text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{checkoutData.restaurant}</h3>
              <p className="text-sm text-gray-500">Estimated: 15-25 min</p>
            </div>
          </div>

          <div className="space-y-3">
            {checkoutData.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <span className="font-semibold text-gray-900">${item.price}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Pickup Location */}
        <Card className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Pickup Location</h3>
          <div className="space-y-3">
            {savedAddresses.map((address) => (
              <div 
                key={address.id}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedAddress === address.id
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedAddress(address.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900 text-sm">{address.label}</h4>
                      {address.isDefault && (
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{address.address}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedAddress === address.id
                      ? 'border-orange-500 bg-orange-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedAddress === address.id && (
                      <i className="ri-check-line text-white text-xs"></i>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Payment Method */}
        <Card className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <div 
                key={method.id}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedPayment === method.id
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedPayment(method.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i className={`${method.icon} text-gray-600 text-lg`}></i>
                    </div>
                    <span className="font-medium text-gray-900 text-sm">{method.label}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPayment === method.id
                      ? 'border-orange-500 bg-orange-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedPayment === method.id && (
                      <i className="ri-check-line text-white text-xs"></i>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Special Instructions */}
        <Card className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Special Instructions</h3>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Add any special requests or notes..."
            className="w-full p-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            rows={3}
            maxLength={500}
          />
          <p className="text-xs text-gray-500 mt-2">{specialInstructions.length}/500 characters</p>
        </Card>

        {/* Order Total */}
        <Card className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900">${checkoutData.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="text-gray-900">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Service Fee</span>
              <span className="text-gray-900">${serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span className="text-gray-900">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 mt-3">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-gray-900 text-lg">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <Button 
          className="w-full py-4 text-lg font-semibold"
          onClick={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing Order...
            </div>
          ) : (
            `Place Order • $${total.toFixed(2)}`
          )}
        </Button>
      </div>
    </div>
  );
}
