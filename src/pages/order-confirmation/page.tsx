
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

interface OrderConfirmationData {
  orderId: string;
  restaurant: string;
  items: Array<{
    id: number;
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  estimatedTime: string;
}

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [countdown, setCountdown] = useState(3);

  const orderData: OrderConfirmationData = location.state || {
    orderId: 'ORD-' + Date.now(),
    restaurant: 'Mario\'s Pizza Palace',
    items: [],
    total: 0,
    estimatedTime: '15-25 min'
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/orders');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <Card className="text-center">
          {/* Success Animation */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
              <i className="ri-check-line text-white text-2xl"></i>
            </div>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 text-sm mb-6">
            Your order has been placed successfully
          </p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Order ID</span>
              <span className="font-medium text-gray-900 text-sm">{orderData.orderId}</span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Restaurant</span>
              <span className="font-medium text-gray-900 text-sm">{orderData.restaurant}</span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Total</span>
              <span className="font-bold text-gray-900">${orderData.total.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Estimated Time</span>
              <span className="font-medium text-orange-600 text-sm">{orderData.estimatedTime}</span>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Preparing your order...</span>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              className="w-full"
              onClick={() => navigate('/orders')}
            >
              Track Order
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </Button>
          </div>

          {/* Auto redirect notice */}
          <p className="text-xs text-gray-500 mt-4">
            Redirecting to orders in {countdown} seconds...
          </p>
        </Card>
      </div>
    </div>
  );
}
