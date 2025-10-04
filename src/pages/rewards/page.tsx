
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import TopNav from '../../components/feature/TopNav';
import BottomNav from '../../components/feature/BottomNav';

const rewardTiers = [
  { name: 'Bronze', min: 0, max: 499, color: 'bg-amber-600', textColor: 'text-amber-600' },
  { name: 'Silver', min: 500, max: 999, color: 'bg-gray-400', textColor: 'text-gray-600' },
  { name: 'Gold', min: 1000, max: 1999, color: 'bg-yellow-500', textColor: 'text-yellow-600' },
  { name: 'Platinum', min: 2000, max: 9999, color: 'bg-purple-500', textColor: 'text-purple-600' }
];

const rewards = [
  {
    id: 1,
    title: 'Free Coffee',
    description: 'Get a free coffee from any cafe',
    points: 200,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20cappuccino%20with%20latte%20art%20in%20white%20ceramic%20cup%2C%20coffee%20shop%20setting%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20appetizing%20presentation%2C%20simple%20background&width=100&height=100&seq=coffee_reward1&orientation=squarish',
    category: 'drinks'
  },
  {
    id: 2,
    title: '$5 Off Any Order',
    description: 'Save $5 on your next order of $20 or more',
    points: 500,
    image: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20discount%20coupon%20with%20dollar%20sign%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=discount1&orientation=squarish',
    category: 'discount'
  },
  {
    id: 3,
    title: 'Free Dessert',
    description: 'Choose any dessert from participating restaurants',
    points: 300,
    image: 'https://readdy.ai/api/search-image?query=Classic%20tiramisu%20dessert%20with%20cocoa%20powder%2C%20layers%20of%20mascarpone%20and%20coffee%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20elegant%20plating%2C%20restaurant%20quality%2C%20simple%20background&width=100&height=100&seq=dessert_reward1&orientation=squarish',
    category: 'food'
  },
  {
    id: 4,
    title: 'Free Delivery',
    description: 'Get free pickup service for your next order',
    points: 150,
    image: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20delivery%20bag%20with%20food%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=delivery1&orientation=squarish',
    category: 'service'
  },
  {
    id: 5,
    title: '$10 Off Any Order',
    description: 'Save $10 on your next order of $40 or more',
    points: 1000,
    image: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20discount%20coupon%20with%20ten%20dollar%20sign%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame&width=100&height=100&seq=discount2&orientation=squarish',
    category: 'discount'
  },
  {
    id: 6,
    title: 'Free Pizza',
    description: 'Get a free medium pizza from Mario\'s Pizza Palace',
    points: 800,
    image: 'https://readdy.ai/api/search-image?query=Delicious%20margherita%20pizza%20with%20fresh%20basil%20and%20mozzarella%2C%20wood-fired%20oven%20baked%2C%20professional%20food%20photography%2C%20appetizing%20presentation%2C%20warm%20lighting%2C%20restaurant%20quality%2C%20simple%20background&width=100&height=100&seq=pizza_reward1&orientation=squarish',
    category: 'food'
  }
];

const recentActivity = [
  {
    id: 1,
    type: 'earned',
    points: 50,
    description: 'Order from Mario\'s Pizza Palace',
    date: '2 hours ago'
  },
  {
    id: 2,
    type: 'redeemed',
    points: -200,
    description: 'Free Coffee reward',
    date: '1 day ago'
  },
  {
    id: 3,
    type: 'earned',
    points: 35,
    description: 'Order from Campus Burger Co.',
    date: '3 days ago'
  },
  {
    id: 4,
    type: 'bonus',
    points: 100,
    description: 'Welcome bonus',
    date: '1 week ago'
  }
];

export default function Rewards() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('rewards');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const currentPoints = 1250;
  const currentTier = rewardTiers.find(tier => currentPoints >= tier.min && currentPoints <= tier.max) || rewardTiers[0];
  const nextTier = rewardTiers.find(tier => tier.min > currentPoints);
  const progressToNext = nextTier ? ((currentPoints - currentTier.min) / (nextTier.min - currentTier.min)) * 100 : 100;

  const categories = [
    { id: 'all', label: 'All Rewards' },
    { id: 'food', label: 'Food' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'discount', label: 'Discounts' },
    { id: 'service', label: 'Services' }
  ];

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards.filter(reward => reward.category === selectedCategory);

  const redeemReward = (rewardId: number, points: number) => {
    if (currentPoints >= points) {
      // Handle reward redemption logic here
      alert('Reward redeemed successfully!');
    } else {
      alert(`You need ${points - currentPoints} more points to redeem this reward.`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav 
        title="Rewards & Points"
        leftAction={
          <button 
            onClick={() => navigate('/profile')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm"
          >
            <i className="ri-arrow-left-line text-gray-700 text-lg"></i>
          </button>
        }
        rightAction={
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <i className="ri-history-line text-lg"></i>
          </button>
        }
      />

      <div className="pt-20 pb-20 px-4">
        {/* Points Summary */}
        <Card className="mb-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-gift-line text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold mb-1">{currentPoints.toLocaleString()}</h2>
            <p className="text-orange-100">Available Points</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-orange-100">Current Tier</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium bg-white/20`}>
                {currentTier.name}
              </span>
            </div>

            {nextTier && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-orange-100">Next Tier</span>
                  <span className="text-white font-medium">{nextTier.name}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-orange-100">Progress to {nextTier.name}</span>
                    <span className="text-white">{nextTier.min - currentPoints} points to go</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-white h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progressToNext}%` }}
                    ></div>
                  </div>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex bg-gray-100 rounded-2xl p-1">
            <button
              onClick={() => setActiveTab('rewards')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === 'rewards'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Available Rewards
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === 'activity'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Points History
            </button>
          </div>
        </div>

        {/* Rewards Tab */}
        {activeTab === 'rewards' && (
          <>
            {/* Category Filter */}
            <div className="mb-6">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Rewards Grid */}
            <div className="space-y-4">
              {filteredRewards.map((reward) => (
                <Card key={reward.id} className="hover:shadow-lg transition-all duration-200">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={reward.image} 
                        alt={reward.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="min-w-0 flex-1 pr-2">
                          <h3 className="font-semibold text-gray-900 text-sm truncate">
                            {reward.title}
                          </h3>
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                            {reward.description}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <i className="ri-gift-line text-orange-500 text-sm"></i>
                          <span className="text-sm font-medium text-orange-600">
                            {reward.points} points
                          </span>
                        </div>
                        
                        <Button 
                          size="sm" 
                          className="px-4"
                          disabled={currentPoints < reward.points}
                          onClick={() => redeemReward(reward.id, reward.points)}
                        >
                          {currentPoints >= reward.points ? 'Redeem' : 'Not Enough Points'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Points History</h3>
              <p className="text-gray-600 text-sm">Track your earning and spending activity</p>
            </div>

            {recentActivity.map((activity) => (
              <Card key={activity.id} className="hover:shadow-lg transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'earned' ? 'bg-green-100' :
                    activity.type === 'redeemed' ? 'bg-red-100' :
                    'bg-orange-100'
                  }`}>
                    <i className={`${
                      activity.type === 'earned' ? 'ri-add-line text-green-600' :
                      activity.type === 'redeemed' ? 'ri-subtract-line text-red-600' :
                      'ri-gift-line text-orange-600'
                    } text-lg`}></i>
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">
                      {activity.description}
                    </h4>
                    <p className="text-xs text-gray-500">{activity.date}</p>
                  </div>
                  
                  <div className={`text-right ${
                    activity.points > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span className="font-semibold">
                      {activity.points > 0 ? '+' : ''}{activity.points}
                    </span>
                    <p className="text-xs text-gray-500">points</p>
                  </div>
                </div>
              </Card>
            ))}

            <div className="text-center pt-4">
              <Button variant="outline">
                Load More Activity
              </Button>
            </div>
          </div>
        )}

        {/* How to Earn Points */}
        <Card className="mt-6 bg-teal-50 border-teal-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <i className="ri-information-line text-teal-600 text-xl"></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">How to Earn Points</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• Earn 2 points for every $1 spent</p>
              <p>• Get bonus points for trying new restaurants</p>
              <p>• Refer friends and earn 100 points each</p>
              <p>• Complete your profile for 50 bonus points</p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
