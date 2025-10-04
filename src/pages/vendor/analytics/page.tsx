
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

const timeRanges = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'year', label: 'This Year' }
];

const analyticsData = {
  today: {
    revenue: 1247.50,
    orders: 47,
    avgOrder: 26.54,
    topItems: [
      { name: 'Margherita Pizza', orders: 12, revenue: 227.88 },
      { name: 'Pepperoni Supreme', orders: 8, revenue: 175.92 },
      { name: 'Garlic Bread', orders: 15, revenue: 104.85 }
    ],
    hourlyData: [
      { hour: '9 AM', orders: 2, revenue: 45.50 },
      { hour: '10 AM', orders: 4, revenue: 89.20 },
      { hour: '11 AM', orders: 6, revenue: 142.30 },
      { hour: '12 PM', orders: 12, revenue: 298.40 },
      { hour: '1 PM', orders: 15, revenue: 387.60 },
      { hour: '2 PM', orders: 8, revenue: 284.50 }
    ]
  },
  week: {
    revenue: 8734.25,
    orders: 329,
    avgOrder: 26.54,
    topItems: [
      { name: 'Margherita Pizza', orders: 84, revenue: 1595.16 },
      { name: 'Pepperoni Supreme', orders: 56, revenue: 1231.44 },
      { name: 'Garlic Bread', orders: 105, revenue: 733.95 }
    ]
  }
};

export default function VendorAnalytics() {
  const navigate = useNavigate();
  const [selectedRange, setSelectedRange] = useState('today');
  
  const currentData = analyticsData[selectedRange as keyof typeof analyticsData] || analyticsData.today;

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
              <h1 className="text-xl font-bold text-gray-900">Analytics</h1>
              <p className="text-sm text-gray-600">Track your business performance</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Time Range Selector */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setSelectedRange(range.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedRange === range.id
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          <Card>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="ri-money-dollar-circle-line text-green-600 text-2xl"></i>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                ${currentData.revenue.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Total Revenue</div>
              <div className="flex items-center justify-center gap-1 mt-2">
                <i className="ri-arrow-up-line text-green-500 text-sm"></i>
                <span className="text-green-500 text-sm font-medium">+12.5%</span>
                <span className="text-gray-500 text-sm">vs last period</span>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="ri-shopping-bag-line text-blue-600 text-xl"></i>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{currentData.orders}</div>
                <div className="text-sm text-gray-500">Total Orders</div>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="ri-calculator-line text-purple-600 text-xl"></i>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">${currentData.avgOrder}</div>
                <div className="text-sm text-gray-500">Avg Order</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Revenue Chart */}
        {selectedRange === 'today' && currentData.hourlyData && (
          <Card className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Hourly Performance</h3>
            <div className="space-y-3">
              {currentData.hourlyData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-700 w-12">{data.hour}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-32">
                      <div 
                        className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(data.orders / 15) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">${data.revenue}</div>
                    <div className="text-xs text-gray-500">{data.orders} orders</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Top Selling Items */}
        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Items</h3>
          <div className="space-y-4">
            {currentData.topItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-orange-600 font-bold text-sm">#{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.orders} orders sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">${item.revenue}</div>
                  <div className="text-xs text-gray-500">Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Performance Insights */}
        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Insights</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="ri-arrow-up-line text-green-600 text-sm"></i>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 text-sm mb-1">Peak Hours</h4>
                <p className="text-xs text-gray-600">
                  Your busiest time is 12-2 PM with 35% of daily orders
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="ri-star-line text-blue-600 text-sm"></i>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 text-sm mb-1">Customer Satisfaction</h4>
                <p className="text-xs text-gray-600">
                  Average rating: 4.8/5 with 94% completion rate
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="ri-lightbulb-line text-orange-600 text-sm"></i>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 text-sm mb-1">Recommendation</h4>
                <p className="text-xs text-gray-600">
                  Consider adding more pizza varieties - they're your top performers
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Export Data */}
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline">
            <i className="ri-download-line mr-2"></i>
            Export Data
          </Button>
          <Button variant="secondary">
            <i className="ri-share-line mr-2"></i>
            Share Report
          </Button>
        </div>
      </div>
    </div>
  );
}
