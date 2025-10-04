
import { ReactNode } from 'react';

interface TopNavProps {
  title?: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  showBack?: boolean;
  onBack?: () => void;
}

export default function TopNav({ 
  title, 
  leftAction, 
  rightAction, 
  showBack = false, 
  onBack 
}: TopNavProps) {
  return (
    <div className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 z-50">
      <div className="flex items-center justify-between h-12">
        <div className="flex items-center gap-3">
          {showBack && (
            <button 
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </button>
          )}
          {leftAction}
        </div>
        
        {title && (
          <h1 className="text-lg font-semibold text-gray-900 text-center flex-1">
            {title}
          </h1>
        )}
        
        <div className="flex items-center gap-2">
          {rightAction}
        </div>
      </div>
    </div>
  );
}
