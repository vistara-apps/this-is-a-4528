import React from 'react';
import { Check, Zap, Crown } from 'lucide-react';

const planFeatures = {
  basic: [
    '5 generations per month',
    'Standard resolution',
    'Basic export formats (OBJ)',
    'Community support'
  ],
  pro: [
    'Unlimited generations',
    'High resolution models',
    'All export formats',
    'Priority processing',
    'Advanced customization',
    'Priority support'
  ]
};

const planIcons = {
  basic: Zap,
  pro: Crown
};

export function PricingPlan({ variant = 'basic', isPopular = false }) {
  const features = planFeatures[variant];
  const Icon = planIcons[variant];
  
  const planData = {
    basic: {
      name: 'Basic',
      price: '$9.99',
      period: '/month',
      description: 'Perfect for hobbyists and small projects'
    },
    pro: {
      name: 'Pro',
      price: '$29.99',
      period: '/month', 
      description: 'For professionals and teams'
    }
  };

  const plan = planData[variant];

  return (
    <div className={`relative bg-surface rounded-lg border ${isPopular ? 'border-accent' : 'border-gray-600'} p-6 shadow-card`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-accent text-bg px-3 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-3">
          <Icon className={`w-8 h-8 ${variant === 'pro' ? 'text-accent' : 'text-primary'}`} />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-1">{plan.name}</h3>
        <p className="text-sm text-text-secondary mb-4">{plan.description}</p>
        
        <div className="flex items-baseline justify-center">
          <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
          <span className="text-text-secondary ml-1">{plan.period}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span className="text-sm text-text-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-3 px-4 rounded-md font-medium transition-colors duration-200 ${
        variant === 'pro' 
          ? 'bg-accent hover:bg-cyan-400 text-bg' 
          : 'bg-primary hover:bg-blue-600 text-white'
      }`}>
        Get Started
      </button>
    </div>
  );
}