
import { useLocation, useNavigate } from 'react-router-dom';

const navItems = [
  { id: 'home', label: 'Home', icon: 'ri-home-line', activePath: '/' },
  { id: 'orders', label: 'Orders', icon: 'ri-file-list-line', activePath: '/orders' },
  { id: 'rewards', label: 'Rewards', icon: 'ri-gift-line', activePath: '/rewards' },
  { id: 'profile', label: 'Profile', icon: 'ri-user-line', activePath: '/profile' }
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
      <div className="grid grid-cols-4 px-0">
        {navItems.map((item) => {
          const isActive = location.pathname === item.activePath;
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.activePath)}
              className={`flex flex-col items-center justify-center py-3 px-2 transition-colors duration-200 ${
                isActive 
                  ? 'text-orange-500' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <i className={`${item.icon} text-xl mb-1`}></i>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
