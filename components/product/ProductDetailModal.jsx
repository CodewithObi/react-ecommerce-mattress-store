import React, { useState } from 'react';
import BaseModal from '../base/BaseModal';
import BaseButton from '../base/BaseButton';
import StarRating from '../ui/StarRating';
import FirmnessScale from '../ui/FirmnessScale';
import Badge from '../ui/Badge';
import { reviewsData } from '../../data/reviews';

/**
 * ProductDetailModal - Detailed product view extending BaseModal
 * Shows full product information with tabs
 */
function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart
}) {
  const [selectedSize, setSelectedSize] = useState('Queen');
  const [activeTab, setActiveTab] = useState('details');

  if (!product) return null;

  // Size price multipliers
  const sizeMultiplier = {
    'Twin': 0.7,
    'Full': 0.85,
    'Queen': 1,
    'King': 1.3,
    'Cal King': 1.35
  };

  // Calculate adjusted price
  const adjustedPrice = Math.round(product.price * (sizeMultiplier[selectedSize] || 1));
  const adjustedOriginalPrice = product.originalPrice 
    ? Math.round(product.originalPrice * (sizeMultiplier[selectedSize] || 1))
    : null;
  const monthlyPayment = Math.round(adjustedPrice / 24);

  // Get reviews for this product
  const productReviews = reviewsData.filter(r => r.productId === product.id);

  const handleAddToCart = () => {
    onAddToCart?.({
      ...product,
      selectedSize,
      adjustedPrice
    });
    onClose?.();
  };

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'materials', label: 'Materials' },
    { id: 'reviews', label: 'Reviews' }
  ];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      showCloseButton={false}
    >
      {/* Hero Image */}
      <div className="relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 z-10"
        >
          <CloseIcon />
        </button>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover rounded-t-3xl"
        />
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-sm font-medium text-indigo-600 uppercase tracking-wider">
              {product.brand}
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-1">{product.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <StarRating rating={Math.round(product.rating)} size="lg" />
            <span className="text-gray-500">({product.reviewCount} reviews)</span>
          </div>
        </div>

        <p className="text-gray-600 mb-6">{product.description}</p>

        {/* Size Selection */}
        <SizeSelector
          sizes={product.sizes}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
        />

        {/* Firmness */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">
            Firmness: {product.firmness}
          </h4>
          <FirmnessScale level={product.firmnessLevel} />
        </div>

        {/* Tabs */}
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Tab Content */}
        <div className="mb-8 min-h-[150px]">
          {activeTab === 'details' && (
            <FeaturesList features={product.features} />
          )}
          {activeTab === 'materials' && (
            <MaterialsList materials={product.materials} />
          )}
          {activeTab === 'reviews' && (
            <ReviewsList reviews={productReviews} />
          )}
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-indigo-900">${adjustedPrice}</span>
              {adjustedOriginalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${adjustedOriginalPrice}
                </span>
              )}
            </div>
            <p className="text-sm text-emerald-600 mt-1">
              or ${monthlyPayment}/mo with 0% APR financing
            </p>
          </div>
          <BaseButton
            variant="primary"
            size="lg"
            onClick={handleAddToCart}
          >
            Add to Cart
          </BaseButton>
        </div>

        {/* Warranty & Trial */}
        <div className="flex gap-6 mt-6 pt-6 border-t border-gray-100">
          <FeatureIcon icon={<ShieldIcon />} text={product.warranty} />
          <FeatureIcon icon={<TruckIcon />} text="Free Delivery & Returns" />
        </div>
      </div>
    </BaseModal>
  );
}

// Sub-components

function SizeSelector({ sizes, selectedSize, onSelectSize }) {
  return (
    <div className="mb-6">
      <h4 className="text-sm font-medium text-gray-700 mb-3">Select Size</h4>
      <div className="flex flex-wrap gap-2">
        {sizes.map(size => (
          <button
            key={size}
            onClick={() => onSelectSize(size)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              selectedSize === size
                ? 'bg-indigo-900 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

function TabNavigation({ tabs, activeTab, onTabChange }) {
  return (
    <div className="border-b border-gray-200 mb-6">
      <div className="flex gap-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`pb-3 text-sm font-medium capitalize transition-colors ${
              activeTab === tab.id
                ? 'text-indigo-900 border-b-2 border-indigo-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function FeaturesList({ features }) {
  return (
    <ul className="space-y-2">
      {features.map((feature, i) => (
        <li key={i} className="flex items-center gap-2 text-gray-600">
          <CheckIcon />
          {feature}
        </li>
      ))}
    </ul>
  );
}

function MaterialsList({ materials }) {
  return (
    <ul className="space-y-2">
      {materials.map((material, i) => (
        <li key={i} className="flex items-center gap-2 text-gray-600">
          <span className="w-2 h-2 bg-indigo-400 rounded-full" />
          {material}
        </li>
      ))}
    </ul>
  );
}

function ReviewsList({ reviews }) {
  if (reviews.length === 0) {
    return <p className="text-gray-500">No reviews yet for this product.</p>;
  }

  return (
    <div className="space-y-4">
      {reviews.map(review => (
        <div key={review.id} className="border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2 mb-2">
            <StarRating rating={review.rating} />
            {review.verified && <Badge.Verified />}
          </div>
          <h5 className="font-medium text-gray-900">{review.title}</h5>
          <p className="text-sm text-gray-600 mt-1">{review.content}</p>
          <p className="text-xs text-gray-400 mt-2">
            By {review.author} on {review.date}
          </p>
        </div>
      ))}
    </div>
  );
}

function FeatureIcon({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span className="text-indigo-600">{icon}</span>
      {text}
    </div>
  );
}

// Icons
function CloseIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
  );
}

export default ProductDetailModal;
