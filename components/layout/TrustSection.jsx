import React from 'react';

/**
 * TrustSection - Trust badges/features section
 */
function TrustSection({ className = '' }) {
  const trustItems = [
    { icon: '🚚', title: 'Free Delivery', description: 'To your doorstep' },
    { icon: '↩️', title: '365-Night Trial', description: 'Risk-free comfort' },
    { icon: '🛡️', title: 'Lifetime Warranty', description: "We've got you covered" },
    { icon: '💳', title: '0% APR Financing', description: 'Easy monthly payments' }
  ];

  return (
    <section className={`bg-indigo-900 py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {trustItems.map((item, index) => (
            <TrustItem
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Trust item component
function TrustItem({ icon, title, description }) {
  return (
    <div>
      <span className="text-4xl block mb-3">{icon}</span>
      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
      <p className="text-indigo-200">{description}</p>
    </div>
  );
}

TrustSection.Item = TrustItem;

export default TrustSection;
