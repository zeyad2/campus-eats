import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/base/Button';

const onboardingSteps = [
  {
    id: 1,
    title: 'Order Your Favorites',
    subtitle: 'Browse hundreds of restaurants and cuisines right on campus',
    image: 'https://readdy.ai/api/search-image?query=Modern%20university%20students%20using%20mobile%20app%20to%20order%20food%2C%20diverse%20group%20of%20happy%20college%20students%20with%20smartphones%2C%20campus%20dining%20hall%20background%2C%20bright%20natural%20lighting%2C%20vibrant%20colors%2C%20youthful%20energy%2C%20professional%20photography%20style%2C%20high%20quality%2C%20contemporary%20university%20lifestyle&width=300&height=300&seq=welcome1&orientation=squarish'
  },
  {
    id: 2,
    title: 'Quick Pickup',
    subtitle: 'Skip the lines and pick up your order when it\'s ready',
    image: 'https://readdy.ai/api/search-image?query=University%20student%20picking%20up%20food%20order%20from%20campus%20restaurant%20counter%2C%20friendly%20staff%20handing%20over%20food%20bag%2C%20modern%20campus%20dining%20environment%2C%20efficient%20service%2C%20bright%20lighting%2C%20professional%20photography%20style%2C%20high%20quality%2C%20vibrant%20colors%2C%20convenient%20pickup%20experience&width=300&height=300&seq=welcome2&orientation=squarish'
  },
  {
    id: 3,
    title: 'Earn Rewards',
    subtitle: 'Get points with every order and unlock exclusive student deals',
    image: 'https://readdy.ai/api/search-image?query=Mobile%20app%20rewards%20screen%20showing%20points%20and%20badges%2C%20student%20loyalty%20program%20interface%2C%20golden%20coins%20and%20gift%20icons%2C%20celebration%20elements%2C%20bright%20cheerful%20colors%2C%20gamification%20design%2C%20professional%20app%20screenshot%20style%2C%20high%20quality%2C%20engaging%20rewards%20system&width=300&height=300&seq=welcome3&orientation=squarish'
  }
];

export default function Welcome() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/login');
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  const currentStepData = onboardingSteps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-teal-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-12">
        <div className="w-16 h-8 flex items-center">
          <span className="text-2xl font-bold text-orange-600" style={{ fontFamily: 'Pacifico, serif' }}>
            logo
          </span>
        </div>
        <button 
          onClick={handleSkip}
          className="text-gray-500 text-sm font-medium"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        {/* Image */}
        <div className="w-80 h-80 mb-8 rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src={currentStepData.image}
            alt={currentStepData.title}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Text Content */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {currentStepData.title}
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-sm">
            {currentStepData.subtitle}
          </p>
        </div>

        {/* Progress Indicators */}
        <div className="flex gap-2 mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentStep 
                  ? 'bg-orange-500 w-8' 
                  : index < currentStep 
                    ? 'bg-orange-300' 
                    : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-sm space-y-4">
          <Button 
            onClick={handleNext}
            className="w-full py-4 text-lg font-semibold"
          >
            {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
          </Button>
          
          {currentStep > 0 && (
            <Button 
              variant="outline"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="w-full py-4 text-lg font-semibold"
            >
              Back
            </Button>
          )}
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="h-2 bg-gradient-to-r from-orange-500 to-teal-500"></div>
    </div>
  );
}