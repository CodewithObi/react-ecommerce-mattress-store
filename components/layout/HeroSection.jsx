import React from 'react';
import BaseButton from '../base/BaseButton';

/**
 * HeroSection - Main landing hero section
 */
function HeroSection({
  title = 'Sleep Better,',
  titleHighlight = 'Live Better',
  subtitle = 'Discover your perfect mattress with our 365-night trial. Free delivery, free returns, and financing options available.',
  badgeText = '✨ New Year Sale — Up to 30% Off',
  primaryCta = 'Shop Mattresses',
  secondaryCta = 'Take the Quiz',
  onPrimaryClick,
  onSecondaryClick,
  stats,
  className = ''
}) {
  const defaultStats = [
    { value: '365', label: 'Night Trial' },
    { value: '4.8★', label: '15,000+ Reviews' },
    { value: 'Free', label: 'Shipping & Returns' }
  ];

  const displayStats = stats || defaultStats;

  return (
    <section className={`relative bg-gradient-to-br from-indigo-50 via-white to-amber-50 pt-24 pb-16 overflow-hidden ${className}`}>
      {/* Background Decorations */}
      <HeroBackground />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            {badgeText && <HeroBadge>{badgeText}</HeroBadge>}
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              {title}<br />
              <span className="text-indigo-600">{titleHighlight}</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
              <BaseButton variant="primary" size="xl" onClick={onPrimaryClick}>
                {primaryCta}
              </BaseButton>
              <BaseButton variant="secondary" size="xl" onClick={onSecondaryClick}>
                {secondaryCta}
              </BaseButton>
            </div>

            <HeroStats stats={displayStats} />
          </div>

          {/* Image */}
          <HeroImage />
        </div>
      </div>
    </section>
  );
}

// Background decorations
function HeroBackground() {
  return (
    <div className="absolute inset-0 opacity-30 pointer-events-none">
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-amber-200 rounded-full blur-3xl" />
    </div>
  );
}

// Badge component
function HeroBadge({ children }) {
  return (
    <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full mb-6">
      {children}
    </span>
  );
}

// Stats component
function HeroStats({ stats }) {
  return (
    <div className="flex items-center gap-8 mt-10 pt-8 border-t border-gray-200">
      {stats.map((stat, index) => (
        <div key={index}>
          <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          <p className="text-sm text-gray-500">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

// Hero image with floating card
function HeroImage() {
  return (
    <div className="relative">
      <img
        src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop"
        alt="Luxury bedroom with mattress"
        className="rounded-3xl shadow-2xl"
      />
      <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-gray-900">0% APR Financing</p>
            <p className="text-sm text-gray-500">As low as $37/mo</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export sub-components
HeroSection.Background = HeroBackground;
HeroSection.Badge = HeroBadge;
HeroSection.Stats = HeroStats;
HeroSection.Image = HeroImage;

export default HeroSection;
